import { cellKey, directionBetween, step } from '../core/Arrow';
import { analyzeDifficulty, countAmbiguousJoins, type DifficultyReport } from '../core/difficulty';
import { createRandom, mixSeed, randomInt, type Random } from '../core/random';
import { exitRay, type FixtureLookup } from '../core/PathChecker';
import { clearInWaves, findSolution } from '../core/solver';
import type { ArrowData, Cell, Direction, Fixture, LevelData } from '../core/types';
import { levelFromMap, levelToMap } from '../levels/levelMap';
import { isPlayable, isSelfTouching, layoutSimilarity, relabel, type GenerateResult } from './generateLevel';

/*
 * Fill-first level generator (developer tool, never used during play).
 *
 * generateLevel() places arrows one by one in reverse solving order, which
 * guarantees solvability but stalls at about 75 % coverage: every new arrow
 * needs a clear exit line, and on a crowded board almost none is left.
 *
 * This generator works the other way round:
 *  1. Cover the whole board with long, winding, non-touching paths (a random
 *     path partition that always extends into the most constrained free
 *     cell, so few cells are stranded). Short leftovers are merged into a
 *     neighbouring path where that keeps it a clean path.
 *  2. Pick a head for every path (either end, pointing the way the path
 *     ends), preferring heads that point into the board, so most arrows
 *     start blocked.
 *  3. Repair: while the level is unsolvable (a set of arrows block each
 *     other) or two arrows read as one, flip a head or split an arrow,
 *     choosing among the arrows involved. Every repair keeps the board
 *     fully covered.
 *  4. Measure it with analyzeDifficulty() and keep it if it fits the
 *     requested score, depth and opening; otherwise flip heads to steer the
 *     score (only edits that stay solvable and readable), or try again.
 *
 * Cells are left empty only when a stranded single cell can't join any path
 * (rare), so coverage is typically 100 % and never below `minCoverage`.
 */

export interface FillOptions {
  readonly rows: number;
  readonly cols: number;
  readonly seed: number;
  readonly id?: number;
  readonly minScore: number;
  readonly maxScore: number;
  /** Accepted dependency depth (waves), inclusive. */
  readonly depth?: readonly [number, number];
  /** Most arrows free at the start. */
  readonly maxInitialFree?: number;
  /** Shortest arrow wanted; shorter leftovers are merged where possible (default 3). */
  readonly minLength?: number;
  /** Longest arrow (default 9). */
  readonly maxLength?: number;
  /** Most right-angle turns per arrow (default 4). */
  readonly maxTurns?: number;
  /** Chance of turning at each step while drawing a path (default 0.45). */
  readonly turnChance?: number;
  /** Longest straight run inside an arrow before it must turn, where it can (default 4). */
  readonly maxStraight?: number;
  /** Highest share of arrows shorter than `minLength` accepted (default 1). */
  readonly maxShortShare?: number;
  /** Lowest average arrow length accepted (default 0). */
  readonly minMeanLength?: number;
  /** Lowest share of covered cells accepted (default 0.97). */
  readonly minCoverage?: number;
  /** Attempts (different partitions) before giving up (default 60). */
  readonly attempts?: number;
  /** Head-flip edits used to steer the score per attempt (default 200). */
  readonly refineSteps?: number;
  /** Flip/split rounds allowed to make a partition solvable and readable (default 400; large boards need more). */
  readonly repairRounds?: number;
  /**
   * Head flips tried per attempt to lengthen the dependency chain before the
   * score is measured (default 0: none). A flip is kept only if the level
   * stays playable and its depth (waves) doesn't drop, with fewer free arrows
   * at the start as the tie-break. Measured with clearInWaves alone, so it
   * stays cheap on large boards, where analyzeDifficulty takes about a second.
   */
  readonly deepenSteps?: number;
  /**
   * A shaped board: only these cells are filled, one string per row with
   * `#` for a cell inside the shape and `.` for one outside (see
   * tools/shapes.ts). Coverage is then measured against the shape's cells.
   */
  readonly mask?: readonly string[];
  /**
   * Share of paths (0..1) allowed to curl against themselves while being
   * drawn: spiral and hook arrows (default 0: every arrow is a clean path
   * with space between its parts, see isSelfTouching). A curling path keeps
   * hugging its own body and may make up to 4 more turns.
   */
  readonly curlChance?: number;
  /**
   * Bottleneck: highest average share of arrows free during a solve
   * (DifficultyReport.estimated.averageFreeShare), so there are few choices
   * at every step, not just at the start.
   */
  readonly maxFreeShare?: number;
  /**
   * Long blockers: lowest share of blocking links that block from 3 or more
   * cells away (exact.longRangeBlocks / exact.blockingRelations), so a
   * blocked arrow can't be read locally.
   */
  readonly minLongRangeShare?: number;
  readonly avoid?: readonly LevelData[];
  readonly similarityLimit?: number;
  /**
   * Walls and mirrors (see LevelData.fixtures): their cells are left out of
   * the fill, and every way out is traced through them (mirrors turn it).
   */
  readonly fixtures?: readonly Fixture[];
}

/** What the helpers need to know about the board: its size and its walls and mirrors. */
export type Board = Pick<LevelData, 'rows' | 'cols' | 'fixtures'>;

const lookups = new WeakMap<readonly Fixture[], FixtureLookup>();
/** A fast fixture lookup for a board (cached per fixture list). */
export function lookupFor(b: Board): FixtureLookup | undefined {
  const list = b.fixtures;
  if (!list || list.length === 0) return undefined;
  let lookup = lookups.get(list);
  if (!lookup) {
    const byCell = new Map(list.map((x) => [cellKey(x.cell), x] as const));
    lookup = (c) => byCell.get(cellKey(c));
    lookups.set(list, lookup);
  }
  return lookup;
}

/** The shape mask with the fixtures' cells taken out (undefined: the whole board). */
export function fillMask(o: FillOptions): readonly string[] | undefined {
  if (!o.fixtures || o.fixtures.length === 0) return o.mask;
  const taken = new Set(o.fixtures.map((x) => cellKey(x.cell)));
  return Array.from({ length: o.rows }, (_, r) =>
    Array.from({ length: o.cols }, (_, c) => ((!o.mask || o.mask[r][c] === '#') && !taken.has(cellKey({ row: r, col: c })) ? '#' : '.')).join(''),
  );
}

export type Path = readonly Cell[];

const DIRS: readonly Direction[] = ['up', 'down', 'left', 'right'];
const SEARCH_ONLY = { lives: false } as const;

export function fillLevel(options: FillOptions): GenerateResult {
  const attempts = options.attempts ?? 60;
  const minCoverage = options.minCoverage ?? 0.97;
  // Cells that may hold arrows: the whole board, or the shape's cells.
  const mask = fillMask(options);
  const area = mask ? mask.join('').split('#').length - 1 : options.rows * options.cols;
  const filled = (level: LevelData) => (coverage(level) * level.rows * level.cols) / area;
  const gapFor = (r: DifficultyReport) => targetGap(options, r);
  const allowCurls = (options.curlChance ?? 0) > 0;
  const tooShort = (level: LevelData) =>
    filled(level) * area < (options.minMeanLength ?? 0) * level.arrows.length ||
    level.arrows.filter((a) => a.cells.length < (options.minLength ?? 3)).length > (options.maxShortShare ?? 1) * level.arrows.length;
  const isNovel = (level: LevelData) => !options.avoid?.some((o) => layoutSimilarity(level, o) > (options.similarityLimit ?? 0.6));
  let closest: { gap: number; score: number; depth: number } | null = null;

  for (let attempt = 0; attempt < attempts; attempt++) {
    const random = createRandom(mixSeed(options.seed, attempt, 0xf111));
    const arrows = buildFilled(random, options);
    if (!arrows) continue;
    // With curls, work on the level as the game will load it: a curled arrow's body order comes from the loader.
    const settle = (l: LevelData | null): LevelData | null => (l && allowCurls ? loadedOrNull(l) : l);
    let level = settle(relabel({ id: options.id ?? 0, rows: options.rows, cols: options.cols, arrows, ...(options.fixtures?.length ? { fixtures: options.fixtures } : {}) }));
    if (!level || filled(level) < minCoverage || tooShort(level) || !isPlayable(level, allowCurls) || !isNovel(level)) continue;
    if (options.deepenSteps) {
      const deeper = settle(relabel(deepen(level, random, options.deepenSteps, allowCurls)));
      if (!deeper || !isPlayable(deeper, allowCurls)) continue;
      level = deeper;
    }

    let report = analyzeDifficulty(asLoaded(level, allowCurls), SEARCH_ONLY);
    // Steer the score with head flips that keep the level solvable and readable.
    for (let i = 0; i < (options.refineSteps ?? 200) && gapFor(report) > 0; i++) {
      const edited = settle(flipRandom(level, random));
      if (!edited || !isPlayable(edited, allowCurls) || !isNovel(edited)) continue;
      const editedReport = analyzeDifficulty(asLoaded(edited, allowCurls), SEARCH_ONLY);
      if (gapFor(editedReport) <= gapFor(report)) {
        level = edited;
        report = editedReport;
      }
    }
    const gap = gapFor(report);
    if (gap === 0) return { ok: true, level, report, attempt };
    if (closest === null || gap < closest.gap) closest = { gap, score: report.score, depth: report.exact.depth };
  }
  return {
    ok: false,
    reason: `no filled ${options.rows}×${options.cols} level scored ${options.minScore}–${options.maxScore} in ${attempts} attempts (closest score ${closest?.score ?? 'none'}${closest ? `, depth ${closest.depth}` : ''})`,
    attempts,
    closestScore: closest?.score ?? null,
  };
}

/** How far a report is from the requested score, depth, opening, bottleneck and long blockers (0: on target). */
export function targetGap(options: FillOptions, r: DifficultyReport): number {
  const scoreGap = r.score < options.minScore ? options.minScore - r.score : r.score > options.maxScore ? r.score - options.maxScore : 0;
  const depthGap = options.depth ? Math.max(0, options.depth[0] - r.exact.depth, r.exact.depth - options.depth[1]) : 0;
  const freeGap = Math.max(0, r.exact.initialFree - (options.maxInitialFree ?? Infinity));
  // In percentage points, like the score.
  const bottleneckGap = Math.max(0, r.estimated.averageFreeShare - (options.maxFreeShare ?? 1)) * 100;
  const longRangeGap = Math.max(0, (options.minLongRangeShare ?? 0) - r.exact.longRangeBlocks / Math.max(1, r.exact.blockingRelations)) * 100;
  return scoreGap + depthGap * 2 + freeGap * 2 + bottleneckGap + longRangeGap;
}

/**
 * The level exactly as the game will load it from its level file (written
 * with levelToMap, read with levelFromMap, which can reorder arrows on large
 * boards). Arrow order changes the simulated part of the score, so every
 * report is measured on this.
 */
export function asLoaded(level: LevelData, curls = false): LevelData {
  return levelFromMap(level.id, levelToMap(level), { curls });
}

/** asLoaded with spiral and hook arrows allowed, or null if a curled arrow can't be traced back. */
export function loadedOrNull(level: LevelData): LevelData | null {
  try {
    return asLoaded(level, true);
  } catch {
    return null;
  }
}

/** Share of grid cells covered by arrows (0..1). */
export function coverage(level: LevelData): number {
  return level.arrows.reduce((n, a) => n + a.cells.length, 0) / (level.rows * level.cols);
}

// ---------------------------------------------------------------- building

function buildFilled(random: Random, o: FillOptions): ArrowData[] | null {
  const minLength = o.minLength ?? 3;
  const maxLength = o.maxLength ?? 9;
  const paths = partition(random, o.rows, o.cols, minLength, maxLength, o.maxTurns ?? 4, o.turnChance ?? 0.45, o.maxStraight ?? 4, fillMask(o), o.curlChance ?? 0);
  mergeShort(paths, minLength, maxLength + 2, (o.maxTurns ?? 4) + 1);
  absorbSingles(paths);

  // Heads: either end; prefer pointing into the board (a longer exit line is blocked by more).
  let arrows: ArrowData[] = [];
  for (const path of paths) {
    if (path.length === 1) continue; // a stranded single cell stays empty
    const options = orientations(path, o);
    if (options.length === 0) {
      // Both ends point back into the path: split it into two arrows.
      for (const part of splitPath(path)) {
        const parts = orientations(part, o);
        if (parts.length > 0) arrows.push(pickInward(parts, o, random));
      }
      continue;
    }
    arrows.push(pickInward(options, o, random));
  }
  arrows = arrows.map((a, i) => ({ ...a, id: `#${i}` }));

  // Repair until solvable and readable, keeping every cell covered.
  for (let round = 0; round < (o.repairRounds ?? 400); round++) {
    const stuck = stuckArrows(o, arrows);
    const joins = stuck.length === 0 ? joinedArrows(o, arrows) : [];
    if (stuck.length === 0 && joins.length === 0) return consolidate(arrows, o, minLength, maxLength + 2, random);
    const pool = stuck.length > 0 ? stuck : joins;
    const target = pool[Math.floor(random() * pool.length)];
    const index = arrows.findIndex((a) => a.id === target);
    const arrow = arrows[index];
    const flipped = flip(arrow, o);
    // Flipping keeps arrows long; split only now and then (or when a flip is impossible).
    if (flipped && random() < 0.9) {
      arrows[index] = flipped;
      continue;
    }
    if (arrow.cells.length >= 4) {
      const parts = splitPath(arrow.cells)
        .map((p) => orientations(p, o))
        .filter((opts) => opts.length > 0)
        .map((opts) => pickInward(opts, o, random));
      if (parts.length === 2) {
        arrows.splice(index, 1, { ...parts[0], id: `${arrow.id}a` }, { ...parts[1], id: `${arrow.id}b` });
        continue;
      }
    }
    if (flipped) arrows[index] = flipped;
  }
  return null;
}

/**
 * Merges arrows shorter than `minLength` into a neighbouring arrow (end to
 * end, as one clean path), keeping a merge only if the level stays solvable
 * and readable. Coverage is unchanged; there are just fewer, longer arrows.
 */
function consolidate(arrows: ArrowData[], o: FillOptions, minLength: number, maxLength: number, random: Random): ArrowData[] {
  const ok = (list: readonly ArrowData[]) =>
    findSolution({ id: 0, rows: o.rows, cols: o.cols, fixtures: o.fixtures, arrows: list }) !== null && countAmbiguousJoins({ id: 0, rows: o.rows, cols: o.cols, arrows: list }) === 0;
  for (let changed = true; changed; ) {
    changed = false;
    for (const short of arrows.filter((a) => a.cells.length < minLength)) {
      const others = arrows.filter((a) => a !== short && a.cells.length + short.cells.length <= maxLength);
      for (const other of others) {
        const joined = joinPaths(other.cells, short.cells);
        if (!joined || isSelfTouching(joined) || countPathTurns(joined) > (o.maxTurns ?? 4) + 1) continue;
        const candidates = orientations(joined, o);
        if (random() < 0.5) candidates.reverse();
        const merged = candidates
          .map((c) => arrows.filter((a) => a !== short && a !== other).concat({ ...c, id: other.id }))
          .find(ok);
        if (merged) {
          arrows = merged;
          changed = true;
          break;
        }
      }
      if (changed) break;
    }
  }
  return arrows;
}

/**
 * Covers the grid with simple, non-self-touching paths. Each path starts in
 * the free cell with the fewest free neighbours and always continues into
 * the most constrained neighbour (ties broken randomly, turns by chance), so
 * corners and narrow gaps are used up first and few cells are stranded.
 */
export function partition(
  random: Random,
  rows: number,
  cols: number,
  minLength: number,
  maxLength: number,
  maxTurns: number,
  turnChance: number,
  maxStraight: number,
  mask?: readonly string[],
  curlChance = 0,
): Path[] {
  const free = new Set<string>();
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (!mask || mask[r][c] === '#') free.add(cellKey({ row: r, col: c }));
  const inside = (c: Cell) => c.row >= 0 && c.row < rows && c.col >= 0 && c.col < cols;
  const freeNeighbours = (c: Cell) => DIRS.map((d) => step(c, d)).filter((n) => inside(n) && free.has(cellKey(n))).length;
  const paths: Path[] = [];

  while (free.size > 0) {
    let start: Cell | null = null;
    let best = Infinity;
    for (const key of free) {
      const [row, col] = key.split(',').map(Number);
      const cell = { row, col };
      const score = freeNeighbours(cell) + random() * 0.5;
      if (score < best) {
        best = score;
        start = cell;
      }
    }
    const path: Cell[] = [start!];
    free.delete(cellKey(start!));
    const target = randomInt(random, minLength, maxLength);
    // A curling path (spiral or hook) may run alongside its own body and turn more.
    // random() is only drawn when curls are on, so existing seeds give the same levels.
    const curl = curlChance > 0 && random() < curlChance;
    const turnLimit = curl ? maxTurns + 4 : maxTurns;
    let heading: Direction | null = null;
    let turns = 0;
    let run = 0;
    while (path.length < target) {
      const at = path[path.length - 1];
      const options = DIRS.filter((d) => {
        const n = step(at, d);
        if (!inside(n) || !free.has(cellKey(n))) return false;
        if (heading !== null && d !== heading && turns >= turnLimit) return false;
        if (curl) return true;
        // Stay a clean path: the new cell may touch only the cell it extends.
        return path.slice(0, -1).every((p) => Math.abs(p.row - n.row) + Math.abs(p.col - n.col) !== 1);
      });
      if (options.length === 0) break;
      // Keep going straight by chance, but never longer than maxStraight when a turn is possible.
      const mustTurn = run >= maxStraight && options.some((d) => d !== heading);
      const straight: Direction | null = heading !== null && !mustTurn && options.includes(heading) && random() > turnChance ? heading : null;
      const chosen: Direction =
        straight ??
        options
          .filter((d) => !mustTurn || d !== heading)
          .map((d) => ({ d, w: freeNeighbours(step(at, d)) + random() * 1.5 }))
          .sort((a, b) => a.w - b.w)[0].d;
      if (heading !== null && chosen !== heading) turns++;
      run = chosen === heading ? run + 1 : 1;
      heading = chosen;
      const next = step(at, chosen);
      path.push(next);
      free.delete(cellKey(next));
    }
    paths.push(path);
  }
  return paths;
}

/** Joins paths shorter than `minLength` onto a neighbouring path's end where the result stays a clean path. */
export function mergeShort(paths: Path[], minLength: number, maxLength: number, maxTurns: number): void {
  for (let changed = true; changed; ) {
    changed = false;
    for (let i = 0; i < paths.length && !changed; i++) {
      const short = paths[i];
      if (short.length >= minLength) continue;
      for (let j = 0; j < paths.length && !changed; j++) {
        if (i === j) continue;
        const joined = joinPaths(paths[j], short);
        if (joined && joined.length <= maxLength && countPathTurns(joined) <= maxTurns && !isSelfTouching(joined)) {
          paths[j] = joined;
          paths.splice(i, 1);
          changed = true;
        }
      }
    }
  }
}

/**
 * A stranded single cell next to the middle of a path: split that path there
 * and attach the cell to one of the halves, so the board stays fully covered
 * with clean paths of at least 2 cells.
 */
export function absorbSingles(paths: Path[]): void {
  const adjacent = (x: Cell, y: Cell) => Math.abs(x.row - y.row) + Math.abs(x.col - y.col) === 1;
  for (let i = paths.length - 1; i >= 0; i--) {
    if (paths[i].length !== 1) continue;
    const single = paths[i][0];
    found: for (let j = 0; j < paths.length; j++) {
      const path = paths[j];
      if (j === i || path.length < 3) continue;
      for (let k = 0; k < path.length; k++) {
        if (!adjacent(path[k], single)) continue;
        // Either [..k] + single and [k+1..], or [..k-1] and single + [k..].
        const options: [Cell[], Cell[]][] = [
          [[...path.slice(0, k + 1), single], path.slice(k + 1)],
          [path.slice(0, k), [single, ...path.slice(k)]],
        ];
        for (const [a, b] of options) {
          if (a.length < 2 || b.length < 2 || isSelfTouching(a) || isSelfTouching(b)) continue;
          paths.splice(j, 1, a, b);
          paths.splice(i < j ? i : i + 1, 1);
          break found;
        }
      }
    }
  }
}

/** `a` and `b` joined end to end in whichever order makes them one path, or null. */
function joinPaths(a: Path, b: Path): Cell[] | null {
  const adjacent = (x: Cell, y: Cell) => Math.abs(x.row - y.row) + Math.abs(x.col - y.col) === 1;
  const ra = [...a].reverse();
  const rb = [...b].reverse();
  for (const [x, y] of [[a, b], [a, rb], [ra, b], [ra, rb]] as const) {
    if (adjacent(x[x.length - 1], y[0])) return [...x, ...y];
  }
  return null;
}

function countPathTurns(path: Path): number {
  let turns = 0;
  for (let i = 2; i < path.length; i++) {
    if (directionBetween(path[i - 2], path[i - 1]) !== directionBetween(path[i - 1], path[i])) turns++;
  }
  return turns;
}

/** Two halves of a path, split near the middle. */
export function splitPath(path: Path): [Path, Path] {
  const cut = Math.ceil(path.length / 2);
  return [path.slice(0, cut), path.slice(cut)];
}

/** The arrows a path can become: a head at either end that doesn't point back into its own body. */
export function orientations(path: Path, b: Board): ArrowData[] {
  if (path.length < 2) return [];
  const out: ArrowData[] = [];
  for (const cells of [path, [...path].reverse()]) {
    const direction = directionBetween(cells[cells.length - 2], cells[cells.length - 1])!;
    const own = new Set(cells.map(cellKey));
    if (!exitRay(cells[cells.length - 1], direction, b.rows, b.cols, lookupFor(b)).some((c) => own.has(cellKey(c)))) out.push({ id: '', direction, cells });
  }
  return out;
}

function exitLength(arrow: ArrowData, b: Board): number {
  return exitRay(arrow.cells[arrow.cells.length - 1], arrow.direction, b.rows, b.cols, lookupFor(b)).length;
}

/** Usually the orientation pointing deeper into the board (longer exit line), sometimes the other. */
function pickInward(options: ArrowData[], b: Board, random: Random): ArrowData {
  if (options.length === 1) return options[0];
  const [a, other] = options;
  const deeper = exitLength(a, b) >= exitLength(other, b) ? a : other;
  return random() < 0.75 ? deeper : deeper === a ? other : a;
}

/** The same path with the head at the other end, if that end may be a head. */
function flip(arrow: ArrowData, b: Board): ArrowData | null {
  const head = cellKey(arrow.cells[arrow.cells.length - 1]);
  const other = orientations(arrow.cells, b).find((o) => cellKey(o.cells[o.cells.length - 1]) !== head);
  return other ? { ...other, id: arrow.id } : null;
}

/** Flips one random arrow's head (a score-steering edit); null if that arrow can't be flipped. */
function flipRandom(level: LevelData, random: Random): LevelData | null {
  const index = Math.floor(random() * level.arrows.length);
  const flipped = flip(level.arrows[index], level);
  if (!flipped) return null;
  const arrows = [...level.arrows];
  arrows[index] = flipped;
  return { ...level, arrows };
}

/**
 * Lengthens the longest dependency chain with head flips (see
 * FillOptions.deepenSteps). Edits that keep the same depth are kept too, so
 * the search can drift across plateaus instead of stopping at the first one.
 */
function deepen(level: LevelData, random: Random, steps: number, allowCurls = false): LevelData {
  // Depth first, then fewer arrows free at the start.
  const measure = (l: LevelData) => {
    const { waves, stuck } = clearInWaves(l);
    return stuck.length > 0 ? -Infinity : waves.length * (l.arrows.length + 1) - waves[0].length;
  };
  let best = measure(level);
  for (let i = 0; i < steps; i++) {
    const edited = flipRandom(level, random);
    if (!edited) continue;
    const value = measure(edited);
    if (value < best || !isPlayable(edited, allowCurls)) continue;
    level = edited;
    best = value;
  }
  return level;
}

/**
 * Ids of arrows that can never leave (in level order; empty if solvable).
 * Removing an arrow only frees cells, so this set is the same whatever order
 * the free arrows are cleared in.
 */
function stuckArrows(b: Board, arrows: readonly ArrowData[]): string[] {
  return clearInWaves({ id: 0, rows: b.rows, cols: b.cols, fixtures: b.fixtures, arrows }).stuck.map((a) => a.id);
}

/** Ids of arrows involved in a head-to-head or tail-to-tail join (they read as one arrow). */
function joinedArrows(b: Board, arrows: readonly ArrowData[]): string[] {
  const { rows, cols } = b;
  if (countAmbiguousJoins({ id: 0, rows, cols, arrows }) === 0) return [];
  return arrows
    .filter((a) => countAmbiguousJoins({ id: 0, rows, cols, arrows: arrows.filter((b) => b.id !== a.id) }) < countAmbiguousJoins({ id: 0, rows, cols, arrows }))
    .map((a) => a.id);
}

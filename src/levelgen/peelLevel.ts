import { cellKey } from '../core/Arrow';
import { analyzeDifficulty, countAmbiguousJoins, type DifficultyReport } from '../core/difficulty';
import { createRandom, mixSeed, type Random } from '../core/random';
import { traceExit } from '../core/PathChecker';
import { clearInWaves } from '../core/solver';
import type { ArrowData, Cell, LevelData } from '../core/types';
import { absorbSingles, asLoaded, coverage, fillMask, lookupFor, loadedOrNull, mergeShort, orientations, partition, splitPath, targetGap, type FillOptions, type Path } from './fillLevel';
import { isPlayable, isSelfTouching, layoutSimilarity, relabel, type GenerateResult } from './generateLevel';

/*
 * Peel generator (developer tool, never used during play): a faster way to
 * the same kind of fully covered board as fillLevel.
 *
 * fillLevel picks every head at random, then repairs and flips heads until
 * the level is solvable and deep enough, measuring the whole level after
 * every edit. On big boss boards with a high depth floor most of that work
 * is thrown away.
 *
 * Here the board is still covered with paths first (the same partition), but
 * the heads are chosen in solving order, one arrow at a time:
 *  1. Among the paths not placed yet, find every head whose way out (through
 *     mirrors and portals) crosses none of them. Removing arrows only frees
 *     cells, so such an arrow can always leave once the arrows placed before
 *     it are gone: the level is solvable by construction.
 *  2. Its wave is 1 + the deepest wave among the placed arrows on its way
 *     out, exactly what clearInWaves will find. Prefer the deepest choice
 *     (with some noise per variant), so depth is built, not searched for.
 *     A new arrow free at the start is taken only when nothing else can
 *     leave, and then the one that lets the most others leave next.
 *  3. If no path has a clear head, split the longest one; a short path that
 *     can never leave (into a wall, round mirrors) is left empty.
 *  4. Fewer free arrows: reverse free arrows, or join one to a neighbour,
 *     where the level stays solvable and gets no shallower.
 * Only variants that reach the depth and opening floors are measured with
 * analyzeDifficulty, the slow step, and `finish` (mechanics, CI) runs on
 * them in the same loop, so a seed does not end on its first miss.
 */

export interface PeelOptions extends FillOptions {
  /** Head orders tried on each partition (default 24); only the best is measured. */
  readonly variants?: number;
  /**
   * Last step for a measured candidate that hits the score targets: add
   * mechanics, check the complexity index. Returns the finished level and
   * its report, or why it was rejected (the search then goes on).
   */
  readonly finish?: (level: LevelData, report: DifficultyReport) => { level: LevelData; report: DifficultyReport } | string;
}

interface End {
  readonly head: boolean;
  readonly dRow: number;
  readonly dCol: number;
}

const SEARCH_ONLY = { lives: false } as const;

export function peelLevel(options: PeelOptions): GenerateResult {
  const attempts = options.attempts ?? 60;
  const variants = options.variants ?? 24;
  const minCoverage = options.minCoverage ?? 0.97;
  const mask = fillMask(options);
  const area = mask ? mask.join('').split('#').length - 1 : options.rows * options.cols;
  const allowCurls = (options.curlChance ?? 0) > 0;
  const minLength = options.minLength ?? 3;
  const maxLength = options.maxLength ?? 9;
  const filled = (level: LevelData) => (coverage(level) * level.rows * level.cols) / area;
  const tooShort = (level: LevelData) =>
    filled(level) * area < (options.minMeanLength ?? 0) * level.arrows.length ||
    level.arrows.filter((a) => a.cells.length < minLength).length > (options.maxShortShare ?? 1) * level.arrows.length;
  const isNovel = (level: LevelData) => !options.avoid?.some((o) => layoutSimilarity(level, o) > (options.similarityLimit ?? 0.6));
  // Depth first, then fewer free arrows at the start (the two floors the slow measurement checks again).
  const shortLimit = options.maxShortShare ?? 1;
  const value = (m: { depth: number; free: number }, arrows: readonly ArrowData[]) => {
    const short = arrows.filter((a) => a.cells.length < minLength).length / arrows.length;
    const mean = arrows.reduce((n, a) => n + a.cells.length, 0) / arrows.length;
    return (
      -Math.max(0, (options.depth?.[0] ?? 0) - m.depth) * 3 -
      Math.max(0, m.free - (options.maxInitialFree ?? Infinity)) * 4 -
      Math.max(0, short - shortLimit) * 100 -
      Math.max(0, (options.minMeanLength ?? 0) - mean) * 20 +
      m.depth * 0.01 -
      m.free * 0.01
    );
  };
  let closest: { gap: number; score: number; depth: number; why?: string; misses?: string } | null = null;
  let built = 0;

  for (let attempt = 0; attempt < attempts; attempt++) {
    const random = createRandom(mixSeed(options.seed, attempt, 0x9ee1));
    const paths = partition(random, options.rows, options.cols, minLength, maxLength, options.maxTurns ?? 4, options.turnChance ?? 0.45, options.maxStraight ?? 4, mask, options.curlChance ?? 0);
    mergeShort(paths, minLength, maxLength + 2, (options.maxTurns ?? 4) + 1);
    absorbSingles(paths);

    // Several head orders on the same partition: keep the best.
    let best: { arrows: ArrowData[]; value: number } | null = null;
    for (let v = 0; v < variants; v++) {
      const peeled = peel(paths, options, random, 0.5 + random() * 3);
      if (!peeled) continue;
      const arrows = tightenOpening(peeled, options, maxLength + 2, allowCurls, random);
      const m = measure(arrows, options);
      if (!m) continue;
      const v2 = value(m, arrows);
      if (!best || v2 > best.value) best = { arrows, value: v2 };
    }
    if (!best) continue;
    built++;

    const settle = (l: LevelData | null): LevelData | null => (l && allowCurls ? loadedOrNull(l) : l);
    const level = settle(relabel({ id: options.id ?? 0, rows: options.rows, cols: options.cols, arrows: best.arrows, ...(options.fixtures?.length ? { fixtures: options.fixtures } : {}) }));
    if (!level || filled(level) < minCoverage || tooShort(level) || !isPlayable(level, allowCurls) || !isNovel(level)) continue;
    // Only boards that reach the depth and opening floors are worth the slow measurement.
    if (best.value < 0 && closest !== null) continue;

    const report = analyzeDifficulty(asLoaded(level, allowCurls), SEARCH_ONLY);
    const gap = targetGap(options, report);
    if (gap === 0) {
      const done = options.finish ? options.finish(level, report) : { level, report };
      if (typeof done !== 'string') return { ok: true, level: done.level, report: done.report, attempt };
      if (closest === null || closest.gap > 0) closest = { gap: 0, score: report.score, depth: report.exact.depth, why: done };
      continue;
    }
    if (closest === null || gap < closest.gap) {
      const e = report.exact;
      const misses = `free ${e.initialFree}, free share ${Math.round(report.estimated.averageFreeShare * 100)}%, long range ${Math.round((e.longRangeBlocks / Math.max(1, e.blockingRelations)) * 100)}%`;
      closest = { gap, score: report.score, depth: e.depth, misses };
    }
  }
  const near = closest?.why ? `, closest ${closest.why}` : closest ? ` (closest score ${closest.score}, depth ${closest.depth}, ${closest.misses})` : ` (${built} boards built, none playable)`;
  return {
    ok: false,
    reason: `no peeled ${options.rows}×${options.cols} level scored ${options.minScore}–${options.maxScore} in ${attempts} attempts${near}`,
    attempts,
    closestScore: closest?.score ?? null,
  };
}

/** Depth and arrows free at the start, or null if stuck or two arrows read as one. */
function measure(arrows: readonly ArrowData[], o: PeelOptions): { depth: number; free: number; first: readonly ArrowData[] } | null {
  const level = { id: 0, rows: o.rows, cols: o.cols, fixtures: o.fixtures, arrows };
  const { waves, stuck } = clearInWaves(level);
  if (stuck.length > 0 || waves.length === 0 || countAmbiguousJoins(level) > 0) return null;
  return { depth: waves.length, free: waves[0].length, first: waves[0] };
}

/**
 * Chooses every path's head in solving order (see the comment at the top).
 * `greed` weighs depth against noise: high values chase the longest chain.
 * Returns the arrows in solving order, or null if no head order was found.
 */
function peel(paths: readonly Path[], o: PeelOptions, random: Random, greed: number): ArrowData[] | null {
  const lookup = lookupFor(o);
  // Paths still on the board, and which one owns each cell.
  const remaining: Path[] = paths.filter((p) => p.length >= 2);
  const owner = new Map<string, number>();
  remaining.forEach((p, i) => p.forEach((c) => owner.set(cellKey(c), i)));
  const alive = new Set(remaining.map((_, i) => i));
  // Placed arrows: the wave of each placed cell, and the ends (for arrows that read as one).
  const waveAt = new Map<string, number>();
  const ends = new Map<string, End>();
  const arrows: ArrowData[] = [];
  let free = 0;

  // Head to head or tail to tail on one line with a placed arrow: they would read as one.
  const joins = (a: ArrowData) =>
    endsOf(a).some(([cell, e]) => {
      const other = ends.get(cellKey({ row: cell.row + e.dRow, col: cell.col + e.dCol }));
      return other !== undefined && other.head === e.head && other.dRow === -e.dRow && other.dCol === -e.dCol;
    });
  /** Every head that can leave now, with its wave and how many placed cells its way out crosses. */
  const candidates = (skip?: number) => {
    const out: { index: number; arrow: ArrowData; wave: number; crossed: number; cells: readonly Cell[] }[] = [];
    for (const index of alive) {
      if (index === skip) continue;
      for (const arrow of orientations(remaining[index], o)) {
        const trace = traceExit(arrow.cells[arrow.cells.length - 1], arrow.direction, o.rows, o.cols, lookup);
        if (trace.end !== 'edge') continue;
        let wave = 1;
        let crossed = 0;
        let blocked = false;
        for (const c of trace.cells) {
          const key = cellKey(c);
          const by = owner.get(key);
          if (by !== undefined && by !== index && alive.has(by) && by !== skip) {
            blocked = true;
            break;
          }
          const w = waveAt.get(key);
          if (w !== undefined) {
            wave = Math.max(wave, w + 1);
            crossed++;
          }
        }
        if (!blocked && !joins(arrow)) out.push({ index, arrow, wave, crossed, cells: trace.cells });
      }
    }
    return out;
  };
  /** Heads that would leave next, not free at the start, once `c` is placed (a one-step look ahead). */
  const opened = (c: { index: number; arrow: ArrowData }) => {
    const keys = new Set(c.arrow.cells.map(cellKey));
    return candidates(c.index).filter((x) => x.cells.some((cell) => keys.has(cellKey(cell)))).length;
  };

  /** Can `part` of path `index` leave now, the rest of that path still on the board? */
  const canLeave = (part: Path, index: number) => {
    const own = new Set(part.map(cellKey));
    return orientations(part, o).some((arrow) => {
      const trace = traceExit(arrow.cells[arrow.cells.length - 1], arrow.direction, o.rows, o.cols, lookup);
      if (trace.end !== 'edge' || joins(arrow)) return false;
      return trace.cells.every((c) => {
        const key = cellKey(c);
        const by = owner.get(key);
        return by === undefined || !alive.has(by) || (by === index && own.has(key));
      });
    });
  };
  /** The cut (path and its two parts, each at least the shortest length wanted) that lets one part leave, most even first. */
  const cutToLeave = (): { index: number; parts: [Path, Path] } | null => {
    const shortest = Math.max(2, o.minLength ?? 3);
    let best: { index: number; parts: [Path, Path] } | null = null;
    let weight = -1;
    for (const index of alive) {
      const path = remaining[index];
      for (let k = shortest; k <= path.length - shortest; k++) {
        const parts: [Path, Path] = [path.slice(0, k), path.slice(k)];
        const w = Math.min(k, path.length - k) + random() * 2;
        if (w <= weight || !parts.some((p) => canLeave(p, index))) continue;
        best = { index, parts };
        weight = w;
      }
    }
    return best;
  };

  while (alive.size > 0) {
    const options = candidates();
    let pick: (typeof options)[number] | null = null;
    const deep = options.filter((c) => c.wave > 1);
    if (deep.length > 0 || free === 0) {
      // Deepest first; then a little for more blockers on the way; noise keeps variants apart.
      let weight = -Infinity;
      for (const c of deep.length > 0 ? deep : options) {
        const w = greed * c.wave + 0.15 * Math.min(c.crossed, 6) + random() * 2;
        if (w > weight) [pick, weight] = [c, w];
      }
    } else if (options.length > 0) {
      // A new free arrow is unavoidable: take the one that lets the most others leave next.
      let most = -1;
      for (const c of options) {
        const n = opened(c) + random() * 0.5;
        if (n > most) [pick, most] = [c, n];
      }
    }
    if (!pick) {
      // Nothing can leave: cut a path where one part can leave at once, both parts long enough.
      const cut = cutToLeave();
      if (cut) {
        alive.delete(cut.index);
        for (const part of cut.parts) {
          const i = remaining.length;
          remaining.push(part);
          part.forEach((c) => owner.set(cellKey(c), i));
          alive.add(i);
        }
        continue;
      }
      // Otherwise split the longest path; a short one that never can leave is left empty.
      let longest = -1;
      for (const i of alive) if (longest < 0 || remaining[i].length > remaining[longest].length) longest = i;
      alive.delete(longest);
      const path = remaining[longest];
      if (path.length >= 4) {
        for (const part of splitPath(path)) {
          const i = remaining.length;
          remaining.push(part);
          part.forEach((c) => owner.set(cellKey(c), i));
          alive.add(i);
        }
      } else {
        // All left are short: drop the one that blocks, the coverage floor decides if that's fine.
        const stuck = [...alive].find((i) => orientations(remaining[i], o).length === 0) ?? longest;
        if (stuck !== longest) {
          alive.add(longest);
          alive.delete(stuck);
        }
      }
      continue;
    }
    alive.delete(pick.index);
    const arrow = { ...pick.arrow, id: `#${arrows.length}` };
    arrows.push(arrow);
    const wave = pick.wave;
    arrow.cells.forEach((c) => waveAt.set(cellKey(c), wave));
    endsOf(arrow).forEach(([cell, e]) => ends.set(cellKey(cell), e));
    if (wave === 1) free++;
  }
  return arrows.length > 0 ? arrows : null;
}

function endsOf(a: ArrowData): [Cell, End][] {
  const head = a.cells[a.cells.length - 1];
  const before = a.cells[a.cells.length - 2];
  const tail = a.cells[0];
  const next = a.cells[1];
  return [
    [head, { head: true, dRow: head.row - before.row, dCol: head.col - before.col }],
    [tail, { head: false, dRow: tail.row - next.row, dCol: tail.col - next.col }],
  ];
}

/**
 * Fewer arrows free at the start: reverses a free arrow, or joins it end to
 * end with a neighbour into one arrow, keeping an edit only if the level
 * stays solvable and readable, gets no shallower and has fewer free arrows.
 * Cheap (clearInWaves only).
 */
function tightenOpening(arrows: ArrowData[], o: PeelOptions, maxLength: number, allowCurls: boolean, random: Random): ArrowData[] {
  let current = measure(arrows, o);
  if (!current) return arrows;
  const target = o.maxInitialFree ?? 0;
  const better = (m: ReturnType<typeof measure>) => m !== null && m.depth >= current!.depth && m.free < current!.free;
  for (let round = 0; current && current.free > target && round < 4; round++) {
    let improved = false;
    for (const a of [...current.first].sort(() => random() - 0.5)) {
      if (!arrows.includes(a)) continue;
      const edits: ArrowData[][] = [];
      const head = cellKey(a.cells[a.cells.length - 1]);
      const reversed = orientations(a.cells, o).find((x) => cellKey(x.cells[x.cells.length - 1]) !== head);
      if (reversed) edits.push(arrows.map((x) => (x === a ? { ...reversed, id: a.id } : x)));
      for (const b of arrows) {
        if (b === a || a.cells.length + b.cells.length > maxLength) continue;
        const joined = joinEnds(a.cells, b.cells);
        if (!joined || (!allowCurls && isSelfTouching(joined))) continue;
        for (const x of orientations(joined, o)) edits.push(arrows.filter((y) => y !== a && y !== b).concat({ ...x, id: b.id }));
      }
      for (const edited of edits) {
        const m = measure(edited, o);
        if (better(m)) {
          arrows = edited;
          current = m;
          improved = true;
          break;
        }
      }
      if (current!.free <= target) break;
    }
    if (!improved) break;
  }
  return arrows;
}

/** Two paths joined end to end in whichever order makes them one path, or null. */
function joinEnds(a: readonly Cell[], b: readonly Cell[]): Cell[] | null {
  const touch = (x: Cell, y: Cell) => Math.abs(x.row - y.row) + Math.abs(x.col - y.col) === 1;
  const ra = [...a].reverse();
  const rb = [...b].reverse();
  for (const [x, y] of [[a, b], [a, rb], [ra, b], [ra, rb]] as const) {
    if (touch(x[x.length - 1], y[0])) return [...x, ...y];
  }
  return null;
}

import { Grid } from './Grid';
import { headOf } from './Arrow';
import { checkExitPath, exitRay } from './PathChecker';
import type { ArrowData, LevelData } from './types';

/**
 * Clears every free arrow at once, wave after wave, until the board is empty
 * or nothing can move. Each wave lists its arrows in level order; `stuck` is
 * what was left when no arrow could move (empty when the level is solvable).
 */
export function clearInWaves(level: LevelData): { waves: ArrowData[][]; stuck: ArrowData[] } {
  const grid = new Grid(level.rows, level.cols, level.fixtures);
  level.arrows.forEach((a) => grid.place(a));
  const waves: ArrowData[][] = [];
  let remaining = [...level.arrows];
  while (remaining.length > 0) {
    // A twin is free exactly when its twin is (same joint check), so pairs stay together.
    const wave = remaining.filter((a) => checkExitPath(grid, a).clear);
    if (wave.length === 0) break;
    wave.forEach((a) => grid.remove(a));
    remaining = remaining.filter((a) => !wave.includes(a));
    waves.push(wave);
  }
  return { waves, stuck: remaining };
}

/**
 * Returns an order in which every arrow can be cleared, or null if the level
 * gets stuck.
 *
 * A greedy strategy is complete here: removing an arrow only ever frees cells,
 * so an arrow that is clear stays clear. Repeatedly removing any clear arrow
 * therefore empties the board whenever any solution exists.
 */
export function findSolution(level: LevelData): string[] | null {
  const grid = new Grid(level.rows, level.cols, level.fixtures);
  level.arrows.forEach((a) => grid.place(a));

  const remaining = [...level.arrows];
  const order: string[] = [];
  while (remaining.length > 0) {
    const index = remaining.findIndex((a) => checkExitPath(grid, a).clear);
    if (index === -1) return null;
    const [next] = remaining.splice(index, 1);
    grid.remove(next);
    order.push(next.id);
    // Its twin leaves with it (one tap): listed right after it.
    const twin = next.twin === undefined ? -1 : remaining.findIndex((a) => a.id === next.twin);
    if (twin >= 0) {
      const [partner] = remaining.splice(twin, 1);
      grid.remove(partner);
      order.push(partner.id);
    }
  }
  return order;
}

export interface LevelStats {
  readonly arrows: number;
  /** Arrows that can be cleared on the very first move. */
  readonly initialFree: number;
  /**
   * Length of the longest blocking chain: the number of "waves" needed if every
   * free arrow were cleared at once in each wave. A rough measure of depth.
   */
  readonly depth: number;
  /** Most arrows that have to be cleared before a single arrow becomes free. */
  readonly maxBlockers: number;
}

/** Difficulty-related numbers for a level, or null if it cannot be solved. */
export function analyzeLevel(level: LevelData): LevelStats | null {
  const { waves, stuck } = clearInWaves(level);
  if (stuck.length > 0) return null;
  const depth = waves.length;
  const initialFree = waves[0]?.length ?? 0;

  // Blockers per arrow: everything standing anywhere on its exit line at the start.
  let maxBlockers = 0;
  for (const a of level.arrows) {
    const blockers = new Set<string>();
    const probe = new Grid(level.rows, level.cols, level.fixtures);
    level.arrows.forEach((other) => probe.place(other));
    for (let check = checkExitPath(probe, a); !check.clear; check = checkExitPath(probe, a)) {
      blockers.add(check.blockerId!);
      probe.remove(level.arrows.find((x) => x.id === check.blockerId)!);
    }
    maxBlockers = Math.max(maxBlockers, blockers.size);
  }

  return { arrows: level.arrows.length, initialFree, depth, maxBlockers };
}

/**
 * Every arrow that has to leave before `target` can (on `grid` as it is):
 * everything on its exit line, then everything on those arrows' exit lines,
 * and so on, in `order` (level-data position) when given. Arrows only ever
 * leave, so the set is exactly what must go: each one is necessary, and
 * clearing them in a solving order frees the target.
 */
export function routeTo(
  target: ArrowData,
  grid: Grid,
  arrowById: (id: string) => ArrowData,
  order?: ReadonlyMap<string, number>,
): string[] {
  const needed = new Set<string>();
  const stack: ArrowData[] = [target];
  while (stack.length > 0) {
    const arrow = stack.pop()!;
    // A twin leaves with its twin: everything in the twin's way must go first too.
    const twin = arrow.twin;
    if (twin !== undefined && grid.has(twin) && twin !== target.id && !needed.has(twin)) {
      needed.add(twin);
      stack.push(arrowById(twin));
    }
    // A locked arrow waits for its key too.
    const key = arrow.lockedBy;
    if (key !== undefined && grid.has(key) && key !== target.id && !needed.has(key)) {
      needed.add(key);
      stack.push(arrowById(key));
    }
    for (const cell of exitRay(headOf(arrow), arrow.direction, grid.rows, grid.cols, (c) => grid.fixtureAt(c))) {
      const id = grid.occupantAt(cell);
      if (id === undefined || id === arrow.id || id === target.id || needed.has(id)) continue;
      needed.add(id);
      stack.push(arrowById(id));
    }
  }
  const ids = [...needed];
  return order ? ids.sort((a, b) => order.get(a)! - order.get(b)!) : ids;
}

export interface CoreStats {
  readonly coreId: string;
  /** Arrows that must leave before the core can, at the start. */
  readonly required: number;
  /** Fewest successful taps that win the level (the route, then the core). */
  readonly minTaps: number;
  /** `required` as a share of the other arrows (0..1): how deeply the core is buried. */
  readonly buried: number;
}

/** How a level's Core Arrow is buried at the start, or null if it has none. */
export function analyzeCore(level: LevelData): CoreStats | null {
  const core = level.arrows.find((a) => a.core);
  if (!core) return null;
  const grid = new Grid(level.rows, level.cols, level.fixtures);
  level.arrows.forEach((a) => grid.place(a));
  const byId = new Map(level.arrows.map((a) => [a.id, a]));
  const required = routeTo(core, grid, (id) => byId.get(id)!).length;
  const others = level.arrows.length - 1;
  return { coreId: core.id, required, minTaps: required + 1, buried: others === 0 ? 0 : required / others };
}

/**
 * Makes one arrow of a generated level its Core Arrow (level tools): the one
 * whose route at the start (see routeTo) is closest to the middle of
 * [minBuried, maxBuried] as a share of the other arrows, the earliest in
 * level order on a tie. Null when no arrow is buried within the range.
 */
export function withCore(level: LevelData, minBuried: number, maxBuried: number): LevelData | null {
  const grid = new Grid(level.rows, level.cols, level.fixtures);
  level.arrows.forEach((a) => grid.place(a));
  const byId = new Map(level.arrows.map((a) => [a.id, a]));
  const others = Math.max(1, level.arrows.length - 1);
  const middle = (minBuried + maxBuried) / 2;
  let best: { id: string; distance: number } | null = null;
  for (const arrow of level.arrows) {
    const buried = routeTo(arrow, grid, (id) => byId.get(id)!).length / others;
    if (buried < minBuried || buried > maxBuried) continue;
    const distance = Math.abs(buried - middle);
    if (!best || distance < best.distance) best = { id: arrow.id, distance };
  }
  if (!best) return null;
  const coreId = best.id;
  return { ...level, arrows: level.arrows.map((a) => (a.id === coreId ? { ...a, core: true } : a)) };
}

/** Shortest arrow that gets a key in generated levels: the key glyph needs room and should be easy to spot. */
export const MIN_KEY_CELLS = 5;

/**
 * Adds `count` lock pairs to a generated level (level tools): each locked
 * arrow is one that is free early in the solve (first third of the waves),
 * each key one that only gets free late (second half), so the lock really
 * changes the order. Both carry a glyph (key, padlock), so keys are long
 * arrows (MIN_KEY_CELLS) and locks at least `lockCells` long (smaller boards
 * may need shorter locks); keys are tried longest first. Locks are tried in a seeded random order;
 * a pair is kept only if the key does not wait for its own lock and the
 * level stays solvable. One lock per key. Null if fewer than `count` pairs fit.
 */
export function withLocks(level: LevelData, count: number, random: () => number, lockCells = MIN_KEY_CELLS): LevelData | null {
  const { waves } = clearInWaves(level);
  const waveOf = new Map<string, number>();
  waves.forEach((wave, i) => wave.forEach((a) => waveOf.set(a.id, i)));
  const depth = waves.length;
  const shuffle = <T>(items: T[]): T[] => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  const early = shuffle(level.arrows.filter((a) => a.cells.length >= lockCells && !a.core).filter((a) => (waveOf.get(a.id) ?? 0) <= Math.floor(depth * 0.35)).map((a) => a.id));
  const late = shuffle(level.arrows.filter((a) => a.cells.length >= MIN_KEY_CELLS && !a.core).filter((a) => (waveOf.get(a.id) ?? 0) >= Math.ceil(depth * 0.5)))
    .sort((a, b) => b.cells.length - a.cells.length) // stable: equal lengths keep their random order
    .map((a) => a.id);
  let current = level;
  const used = new Set<string>();
  let made = 0;
  for (const lock of early) {
    if (made >= count) break;
    if (used.has(lock)) continue;
    for (const key of late) {
      if (used.has(key) || key === lock) continue;
      const candidate: LevelData = { ...current, arrows: current.arrows.map((a) => (a.id === lock ? { ...a, lockedBy: key } : a)) };
      if (findSolution(candidate) === null) continue;
      current = candidate;
      used.add(lock).add(key);
      made++;
      break;
    }
  }
  return made >= count ? current : null;
}

/**
 * Marks `count` arrows of a generated level as bombs (level tools): arrows
 * from the middle of the solve (between a quarter and three quarters of the
 * waves) with at least two neighbours, so each blast clears a real cluster,
 * in a seeded random order, never next to another bomb. A bomb only ever
 * removes arrows, so the level stays solvable.
 */
export function withBombs(level: LevelData, count: number, random: () => number): LevelData {
  const { waves } = clearInWaves(level);
  const waveOf = new Map<string, number>();
  waves.forEach((wave, i) => wave.forEach((a) => waveOf.set(a.id, i)));
  const grid = new Grid(level.rows, level.cols, level.fixtures);
  level.arrows.forEach((a) => grid.place(a));
  const neighbours = (a: ArrowData): Set<string> => {
    const out = new Set<string>();
    for (const c of a.cells) {
      for (const n of [{ row: c.row - 1, col: c.col }, { row: c.row + 1, col: c.col }, { row: c.row, col: c.col - 1 }, { row: c.row, col: c.col + 1 }]) {
        const id = grid.occupantAt(n);
        if (id !== undefined && id !== a.id) out.add(id);
      }
    }
    return out;
  };
  const depth = waves.length;
  const coreId = level.arrows.find((a) => a.core)?.id;
  const candidates = level.arrows.filter((a) => {
    const w = waveOf.get(a.id) ?? 0;
    const near = neighbours(a);
    // Never next to the core: its blast would win the level at once.
    return w >= depth * 0.25 && w <= depth * 0.75 && !a.core && a.twin === undefined && near.size >= 2 && (coreId === undefined || !near.has(coreId));
  });
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  const bombs = new Set<string>();
  for (const a of candidates) {
    if (bombs.size >= count) break;
    if ([...neighbours(a)].some((id) => bombs.has(id))) continue;
    bombs.add(a.id);
  }
  return { ...level, arrows: level.arrows.map((a) => (bombs.has(a.id) ? { ...a, bomb: true } : a)) };
}

/**
 * Marks `count` arrows as armoured (level tools): among those free early in
 * the solve (first half of the waves), where a second tap costs the most
 * time, in a seeded random order; never a bomb or the core. Armour never
 * changes what can be solved.
 */
export function withArmor(level: LevelData, count: number, random: () => number): LevelData {
  const { waves } = clearInWaves(level);
  const early = waves.slice(0, Math.max(1, Math.ceil(waves.length / 2))).flat().filter((a) => !a.bomb && !a.core && a.twin === undefined);
  for (let i = early.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [early[i], early[j]] = [early[j], early[i]];
  }
  const armored = new Set(early.slice(0, count).map((a) => a.id));
  return { ...level, arrows: level.arrows.map((a) => (armored.has(a.id) ? { ...a, armored: true } : a)) };
}

/** Shortest arrow that becomes a twin in generated levels: the linked-rings glyph needs room. */
export const MIN_TWIN_CELLS = 3;

/**
 * Links `count` twin pairs in a generated level (level tools): one twin
 * free early in the solve (first third of the waves) with one that only
 * gets free late (second half), so the early one is held back and the pair
 * changes the order. Never the core, a lock or a key (apply bombs and armour
 * after). Tried in a seeded random order; a pair is kept only if the level
 * stays solvable. Null if fewer than `count` pairs fit.
 */
export function withTwins(level: LevelData, count: number, random: () => number): LevelData | null {
  const { waves } = clearInWaves(level);
  const waveOf = new Map<string, number>();
  waves.forEach((wave, i) => wave.forEach((a) => waveOf.set(a.id, i)));
  const depth = waves.length;
  const keys = new Set(level.arrows.flatMap((a) => (a.lockedBy === undefined ? [] : [a.lockedBy])));
  const shuffle = <T>(items: T[]): T[] => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  };
  const usable = level.arrows.filter((a) => a.cells.length >= MIN_TWIN_CELLS && !a.core && a.lockedBy === undefined && !keys.has(a.id) && a.twin === undefined);
  const early = shuffle(usable.filter((a) => (waveOf.get(a.id) ?? 0) <= Math.floor(depth * 0.35)).map((a) => a.id));
  const late = shuffle(usable.filter((a) => (waveOf.get(a.id) ?? 0) >= Math.ceil(depth * 0.5)).map((a) => a.id));
  let current = level;
  const used = new Set<string>();
  let made = 0;
  for (const a of early) {
    if (made >= count) break;
    if (used.has(a)) continue;
    for (const b of late) {
      if (used.has(b) || b === a) continue;
      const candidate: LevelData = {
        ...current,
        arrows: current.arrows.map((x) => (x.id === a ? { ...x, twin: b } : x.id === b ? { ...x, twin: a } : x)),
      };
      if (findSolution(candidate) === null) continue;
      current = candidate;
      used.add(a).add(b);
      made++;
      break;
    }
  }
  return made >= count ? current : null;
}

import { cellKey, directionBetween, headOf, step } from './Arrow';
import { GameState } from './GameState';
import { Grid } from './Grid';
import { checkExitPath, exitRay } from './PathChecker';
import { clearInWaves } from './solver';
import { createRandom } from './random';
import { STARTING_LIVES, type ArrowData, type Cell, type LevelData } from './types';

/*
 * Difficulty analysis.
 *
 * Under the current rules a level can never become unsolvable (removing an
 * arrow only frees cells) and the move count always equals the arrow count.
 * So the only real difficulty is *finding* an arrow that can escape, again
 * and again, until the board is empty. The metrics below try to capture that.
 *
 * Exact metrics are computed directly from the rules. Estimated metrics come
 * from simulating a player who taps arrows uniformly at random; the simulation
 * uses a fixed seed, so results are deterministic, but they describe a naive
 * player, not a human one. The final score is a weighted heuristic on top of
 * both and has not been validated against real players.
 *
 * Two models are reported side by side:
 * - the "search" model (the original 0–100 `score`), which describes how
 *   hard it is to find escapable arrows, independent of lives;
 * - the "lives" model (`lives`), added with the three-life rules: it plays
 *   the level with simple simulated strategies under the real GameState rules
 *   (mistakes, red arrows, chain reactions) and reports how often each would
 *   finish within three lives.
 */

export interface ExactMetrics {
  readonly rows: number;
  readonly cols: number;
  readonly arrows: number;
  /** Share of grid cells covered by arrows (0..1). */
  readonly density: number;
  /** Average arrow length in cells. */
  readonly meanLength: number;
  /** Side of the largest square of empty cells: a measure of unused board area (0 = full). */
  readonly largestEmptySquare: number;
  /** Arrows that can escape on the very first move. */
  readonly initialFree: number;
  /** Share of arrows blocked at the start (0..1). */
  readonly blockedShare: number;
  /** Blocking relations at the start: (arrow, arrow on its exit line) pairs. */
  readonly blockingRelations: number;
  /** Most arrows standing on a single arrow's exit line. */
  readonly maxBlockers: number;
  /** Relations where the blocker is 3+ cells ahead of the head: easy to overlook. */
  readonly longRangeBlocks: number;
  /** Waves needed if every free arrow were cleared at once each time (longest dependency chain). */
  readonly depth: number;
  /** Arrows freed in each wave, starting with the initially free ones. */
  readonly waves: readonly number[];
  /** Total right-angle turns across all arrows. */
  readonly turns: number;
  /**
   * Places where two different arrows meet end-to-end in a straight line and
   * could be read as one arrow. 0 is best for readability.
   */
  readonly ambiguousJoins: number;
}

export interface EstimatedMetrics {
  /** Average number of escapable arrows each time the player looks for a move. */
  readonly averageChoices: number;
  /** Average share of remaining arrows that can escape (0..1). Lower = harder to spot. */
  readonly averageFreeShare: number;
  /** Lowest free share seen in a typical play-through (averaged over simulations). */
  readonly bottleneckShare: number;
  /** Blocked taps a random tapper makes per successful move. */
  readonly wrongTapsPerMove: number;
}

/** Results of one simulated strategy under the lives rules. */
export interface StrategyResult {
  /** Average blocked taps (mistakes) needed to clear the whole board. */
  readonly expectedMistakes: number;
  /** Share of play-throughs that finish with at least one life left (0..1). */
  readonly winRate: number;
  /** Average arrows cleared by chain reactions per play-through. */
  readonly averageChainClears: number;
}

export interface LivesModel {
  /** Taps a random arrow that isn't red. Knows nothing about the board. */
  readonly random: StrategyResult;
  /**
   * Only taps arrows whose very next cell is empty or off the board (picks
   * randomly among those). Catches adjacent blockers, misses distant ones.
   */
  readonly nearSighted: StrategyResult;
  /** Arrows that look free at a glance (next cell clear) but are blocked further along. */
  readonly deceptiveArrows: number;
  /**
   * 0..100 heuristic: how likely simple strategies are to run out of lives
   * (60% near-sighted failure rate + 40% random failure rate). Not a
   * measurement of human failure rates.
   */
  readonly riskScore: number;
}

export interface ScoreComponent {
  readonly name: string;
  /** 0..1 after normalisation. */
  readonly value: number;
  readonly weight: number;
}

export type DifficultyCategory =
  | 'Very easy'
  | 'Easy'
  | 'Easy–medium'
  | 'Medium'
  | 'Medium–hard'
  | 'Hard'
  | 'Very hard';

export interface DifficultyReport {
  readonly exact: ExactMetrics;
  readonly estimated: EstimatedMetrics;
  readonly components: readonly ScoreComponent[];
  /** Search model: 0..100, deterministic. A heuristic, not a measurement of human difficulty. */
  readonly score: number;
  readonly category: DifficultyCategory;
  /** Lives model: simulated play under the three-life rules (null when skipped). */
  readonly lives: LivesModel | null;
}

/** Lower bounds (inclusive) of each category, from hardest to easiest. */
export const CATEGORY_BANDS: readonly (readonly [number, DifficultyCategory])[] = [
  [70, 'Very hard'],
  [58, 'Hard'],
  [48, 'Medium–hard'],
  [38, 'Medium'],
  [28, 'Easy–medium'],
  [16, 'Easy'],
  [0, 'Very easy'],
];

export function categoryFor(score: number): DifficultyCategory {
  return CATEGORY_BANDS.find(([min]) => score >= min)![1];
}

const SIMULATIONS = 200;
const SIMULATION_SEED = 0x5eed;

export interface AnalyzeOptions {
  /**
   * Also run the lives model (default true). The generator skips it: it only
   * steers by the search score and calls this hundreds of times.
   */
  readonly lives?: boolean;
}

export function analyzeDifficulty(level: LevelData, options: AnalyzeOptions = {}): DifficultyReport {
  const exact = exactMetrics(level);
  const estimated = simulateRandomPlayer(level);

  const turnsPerArrow = exact.turns / Math.max(1, exact.arrows);
  const components: ScoreComponent[] = [
    // Finding a free arrow: the core of this puzzle. 1 wrong tap per move → 0.33, 4 → 0.67.
    { name: 'search', value: saturate(estimated.wrongTapsPerMove, 2), weight: 35 },
    // How many layers the player has to peel off.
    { name: 'depth', value: saturate(exact.depth - 1, 5), weight: 20 },
    // How tangled the board is: blocking relations per arrow.
    { name: 'entanglement', value: saturate(exact.blockingRelations / Math.max(1, exact.arrows), 1.5), weight: 15 },
    // Blockers far down an arrow's line are easy to miss.
    { name: 'long-range', value: exact.longRangeBlocks / Math.max(1, exact.blockingRelations), weight: 10 },
    // More arrows means more to scan, with diminishing effect.
    { name: 'size', value: saturate(exact.arrows, 20), weight: 10 },
    // Busy, twisty boards are harder to read.
    { name: 'visual', value: 0.6 * exact.density + 0.4 * saturate(turnsPerArrow, 1), weight: 10 },
  ];
  const total = components.reduce((sum, c) => sum + c.weight, 0);
  const score = Math.round((100 * components.reduce((sum, c) => sum + c.value * c.weight, 0)) / total);

  return { exact, estimated, components, score, category: categoryFor(score), lives: options.lives === false ? null : livesModel(level) };
}

const LIVES_SIMULATIONS = 200;
const LIVES_SEED = 0x11fe;

type Strategy = (state: GameState, level: LevelData, random: () => number) => string;

/** Uniformly random among arrows that are not red (re-tapping a red arrow is pointless). */
const randomStrategy: Strategy = (state, _level, random) => {
  const options = state.getArrows().filter((a) => !state.isActivated(a.id));
  return options[Math.floor(random() * options.length)].id;
};

/** Prefers arrows whose next cell looks clear; falls back to random. */
const nearSightedStrategy: Strategy = (state, level, random) => {
  const options = state.getArrows().filter((a) => !state.isActivated(a.id));
  const looksFree = options.filter((a) => {
    const next = step(headOf(a), a.direction);
    const inside = next.row >= 0 && next.row < level.rows && next.col >= 0 && next.col < level.cols;
    return !inside || state.arrowIdAt(next.row, next.col) === undefined;
  });
  const pool = looksFree.length > 0 ? looksFree : options;
  return pool[Math.floor(random() * pool.length)].id;
};

function simulateStrategy(level: LevelData, strategy: Strategy, seed: number): StrategyResult {
  const random = createRandom(seed);
  let mistakes = 0;
  let wins = 0;
  let chainClears = 0;
  for (let run = 0; run < LIVES_SIMULATIONS; run++) {
    // Unlimited lives so every mistake is counted; a run "wins" if it needed fewer than 3.
    const state = new GameState(level, { validate: false, startingLives: Number.MAX_SAFE_INTEGER, clock: () => 0 }); // a quick player: every streak counts
    while (state.isPlaying) state.tryMove(strategy(state, level, random));
    const snapshot = state.snapshot();
    mistakes += snapshot.mistakes;
    chainClears += snapshot.autoClears;
    if (snapshot.mistakes < (level.lives ?? STARTING_LIVES)) wins++; // a one-life level forgives no mistake
  }
  return {
    expectedMistakes: mistakes / LIVES_SIMULATIONS,
    winRate: wins / LIVES_SIMULATIONS,
    averageChainClears: chainClears / LIVES_SIMULATIONS,
  };
}

function livesModel(level: LevelData): LivesModel {
  const random = simulateStrategy(level, randomStrategy, LIVES_SEED);
  const nearSighted = simulateStrategy(level, nearSightedStrategy, LIVES_SEED + 1);

  const grid = placeAll(level);
  const deceptiveArrows = level.arrows.filter((a) => {
    const next = step(headOf(a), a.direction);
    const nextFree = !grid.inBounds(next) || grid.occupantAt(next) === undefined;
    return nextFree && !checkExitPath(grid, a).clear;
  }).length;

  const riskScore = Math.round(100 * (0.6 * (1 - nearSighted.winRate) + 0.4 * (1 - random.winRate)));
  return { random, nearSighted, deceptiveArrows, riskScore };
}

/** x / (x + half): 0 at 0, 0.5 at `half`, approaching 1. */
function saturate(x: number, half: number): number {
  return x <= 0 ? 0 : x / (x + half);
}

function placeAll(level: LevelData): Grid {
  const grid = new Grid(level.rows, level.cols, level.fixtures);
  level.arrows.forEach((a) => grid.place(a));
  return grid;
}

/** Every arrow standing on `arrow`'s exit line, with its distance from the head. */
function blockersOf(grid: Grid, arrow: ArrowData): { id: string; distance: number }[] {
  const seen = new Map<string, number>();
  exitRay(headOf(arrow), arrow.direction, grid.rows, grid.cols, (c) => grid.fixtureAt(c)).forEach((c, i) => {
    const id = grid.occupantAt(c);
    if (id !== undefined && id !== arrow.id && !seen.has(id)) seen.set(id, i + 1);
  });
  return [...seen].map(([id, d]) => ({ id, distance: d }));
}

function exactMetrics(level: LevelData): ExactMetrics {
  const grid = placeAll(level);
  let blockingRelations = 0;
  let maxBlockers = 0;
  let longRangeBlocks = 0;
  for (const arrow of level.arrows) {
    const blockers = blockersOf(grid, arrow);
    blockingRelations += blockers.length;
    maxBlockers = Math.max(maxBlockers, blockers.length);
    longRangeBlocks += blockers.filter((b) => b.distance >= 3).length;
  }

  // Waves: clear every free arrow at once until the board is empty (an
  // unsolvable level stops early; validation reports that separately).
  const waves = clearInWaves(level).waves.map((wave) => wave.length);

  const occupied = level.arrows.reduce((sum, a) => sum + a.cells.length, 0);
  const initialFree = waves[0] ?? 0;
  return {
    rows: level.rows,
    cols: level.cols,
    arrows: level.arrows.length,
    density: occupied / (level.rows * level.cols),
    meanLength: level.arrows.length === 0 ? 0 : occupied / level.arrows.length,
    largestEmptySquare: largestEmptySquare(level),
    initialFree,
    blockedShare: level.arrows.length === 0 ? 0 : 1 - initialFree / level.arrows.length,
    blockingRelations,
    maxBlockers,
    longRangeBlocks,
    depth: waves.length,
    waves,
    turns: level.arrows.reduce((sum, a) => sum + countTurns(a), 0),
    ambiguousJoins: countAmbiguousJoins(level),
  };
}

/**
 * The blocking relations of a level seen as a graph: arrow A depends on B
 * when B stands on A's exit line at the start. A solvable level's graph has
 * no cycles, and an arrow's wave (see clearInWaves) is the length of the
 * longest dependency chain starting at it.
 */
export interface DependencyGraph {
  /** Dependencies (the same count as ExactMetrics.blockingRelations). */
  readonly links: number;
  /** Groups of arrows tied together by dependencies (either way); a free-standing arrow is its own group. */
  readonly groups: number;
  readonly largestGroup: number;
  /** Most arrows waiting on one arrow (it stands on all their exit lines). */
  readonly maxDependents: number;
  /**
   * One longest chain, in solving order: each arrow stands on the next one's
   * exit line, so none can leave before the one before it. Its length is the depth.
   */
  readonly criticalPath: readonly string[];
  /**
   * Wave by wave (every free arrow cleared at once): the share of arrows still
   * on the board that look free (the next cell is empty or off the board)
   * but are blocked further along. Misleading arrows as play goes on.
   */
  readonly decoyShareByWave: readonly number[];
}

/** Dependency-graph measures for a level (see DependencyGraph). Linear in links plus waves × arrows. */
export function dependencyGraph(level: LevelData): DependencyGraph {
  const grid = placeAll(level);
  const index = new Map(level.arrows.map((a, i) => [a.id, i]));
  const blockers = level.arrows.map((a) => blockersOf(grid, a).map((b) => index.get(b.id)!));
  const dependents = new Array<number>(level.arrows.length).fill(0);
  blockers.forEach((list) => list.forEach((b) => dependents[b]++));

  // Groups: union-find over the links.
  const parent = level.arrows.map((_, i) => i);
  const root = (i: number): number => (parent[i] === i ? i : (parent[i] = root(parent[i])));
  blockers.forEach((list, i) => list.forEach((b) => (parent[root(i)] = root(b))));
  const sizes = new Map<number, number>();
  level.arrows.forEach((_, i) => sizes.set(root(i), (sizes.get(root(i)) ?? 0) + 1));

  // Waves, with the decoy share at the start of each one.
  const wave = new Array<number>(level.arrows.length).fill(0);
  const decoyShareByWave: number[] = [];
  let remaining = level.arrows.map((_, i) => i);
  for (let w = 1; remaining.length > 0; w++) {
    const checks = remaining.map((i) => checkExitPath(grid, level.arrows[i]));
    const free = remaining.filter((_, k) => checks[k].clear);
    if (free.length === 0) break;
    const decoys = checks.filter((c) => !c.clear && c.path.length > 0).length;
    decoyShareByWave.push(decoys / remaining.length);
    free.forEach((i) => {
      wave[i] = w;
      grid.remove(level.arrows[i]);
    });
    remaining = remaining.filter((i) => wave[i] === 0);
  }

  // Walk back from an arrow of the last wave: each step to a blocker one wave earlier.
  const criticalPath: string[] = [];
  const depth = Math.max(0, ...wave);
  let at = depth > 0 && remaining.length === 0 ? wave.indexOf(depth) : -1;
  while (at >= 0) {
    criticalPath.unshift(level.arrows[at].id);
    const w = wave[at];
    at = w > 1 ? blockers[at].find((b) => wave[b] === w - 1)! : -1;
  }

  return {
    links: blockers.reduce((n, list) => n + list.length, 0),
    groups: sizes.size,
    largestGroup: Math.max(0, ...sizes.values()),
    maxDependents: Math.max(0, ...dependents),
    criticalPath,
    decoyShareByWave,
  };
}

/** Side of the largest all-empty square on the board (classic dynamic programming over cells). */
export function largestEmptySquare(level: LevelData): number {
  const filled = new Set(level.arrows.flatMap((a) => a.cells.map(cellKey)));
  let best = 0;
  let prev: number[] = new Array(level.cols).fill(0);
  for (let r = 0; r < level.rows; r++) {
    const row: number[] = new Array(level.cols).fill(0);
    for (let c = 0; c < level.cols; c++) {
      if (filled.has(cellKey({ row: r, col: c }))) continue;
      row[c] = r === 0 || c === 0 ? 1 : 1 + Math.min(prev[c], row[c - 1], prev[c - 1]);
      best = Math.max(best, row[c]);
    }
    prev = row;
  }
  return best;
}

export function countTurns(arrow: ArrowData): number {
  let turns = 0;
  for (let i = 2; i < arrow.cells.length; i++) {
    if (directionBetween(arrow.cells[i - 2], arrow.cells[i - 1]) !== directionBetween(arrow.cells[i - 1], arrow.cells[i])) {
      turns++;
    }
  }
  return turns;
}

/**
 * Two arrows "join" ambiguously when an end of one touches an end of the
 * other and both end segments lie on the same straight line, so the pair can
 * look like a single long arrow. The arrowhead usually makes a head-to-tail
 * join readable, so only tail-to-tail and head-to-head joins count.
 */
export function countAmbiguousJoins(level: LevelData): number {
  interface End {
    readonly id: string;
    readonly cell: Cell;
    /** Unit vector pointing outwards from the arrow at this end. */
    readonly out: { dRow: number; dCol: number };
    readonly isHead: boolean;
  }
  const ends: End[] = [];
  for (const a of level.arrows) {
    const cells = a.cells;
    const head = cells[cells.length - 1];
    const headOut = step(head, a.direction);
    ends.push({ id: a.id, cell: head, out: { dRow: headOut.row - head.row, dCol: headOut.col - head.col }, isHead: true });
    if (cells.length > 1) {
      const tail = cells[0];
      const next = cells[1];
      ends.push({ id: a.id, cell: tail, out: { dRow: tail.row - next.row, dCol: tail.col - next.col }, isHead: false });
    }
  }
  const byCell = new Map(ends.map((e) => [cellKey(e.cell), e] as const));
  let joins = 0;
  for (const e of ends) {
    const neighbour = byCell.get(cellKey({ row: e.cell.row + e.out.dRow, col: e.cell.col + e.out.dCol }));
    if (!neighbour || neighbour.id === e.id || neighbour.isHead !== e.isHead) continue;
    // Facing each other along the same line?
    if (neighbour.out.dRow === -e.out.dRow && neighbour.out.dCol === -e.out.dCol) joins++;
  }
  return joins / 2; // each join was counted from both ends
}

/**
 * Simulates a player with no strategy: tap a random remaining arrow; if it is
 * blocked, try another. Deterministic thanks to the fixed seed.
 */
function simulateRandomPlayer(level: LevelData): EstimatedMetrics {
  const random = createRandom(SIMULATION_SEED);
  let wrongTaps = 0;
  let moves = 0;
  let choiceSum = 0;
  let shareSum = 0;
  let bottleneckSum = 0;

  for (let run = 0; run < SIMULATIONS; run++) {
    const grid = placeAll(level);
    const remaining = [...level.arrows];
    let bottleneck = 1;
    while (remaining.length > 0) {
      const free = remaining.filter((a) => checkExitPath(grid, a).clear);
      if (free.length === 0) break;
      const share = free.length / remaining.length;
      choiceSum += free.length;
      shareSum += share;
      bottleneck = Math.min(bottleneck, share);
      // Expected wrong taps before hitting a free arrow when sampling without
      // replacement: blocked / (free + 1). Exact for this state.
      wrongTaps += (remaining.length - free.length) / (free.length + 1);
      const chosen = free[Math.floor(random() * free.length)];
      grid.remove(chosen);
      remaining.splice(remaining.indexOf(chosen), 1);
      // Its twin leaves with it.
      const twin = chosen.twin === undefined ? -1 : remaining.findIndex((a) => a.id === chosen.twin);
      if (twin >= 0) grid.remove(remaining.splice(twin, 1)[0]);
      moves++;
    }
    bottleneckSum += bottleneck;
  }

  return {
    averageChoices: moves === 0 ? 0 : choiceSum / moves,
    averageFreeShare: moves === 0 ? 0 : shareSum / moves,
    bottleneckShare: bottleneckSum / SIMULATIONS,
    wrongTapsPerMove: moves === 0 ? 0 : wrongTaps / moves,
  };
}

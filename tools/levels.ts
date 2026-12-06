/*
 * NEON ESCAPE level tools (developer only).
 *
 *   npm run levels:analyze [-- --level N]     difficulty table, or details for one level
 *   npm run levels:validate                   check every registered level; exit 1 on problems
 *   npm run levels:generate -- [options]      generate candidate levels offline
 *
 * Generate options:
 *   --size N | --rows N --cols N   grid (default 7×7)
 *   --min S --max S                accepted difficulty score range (default 40–60)
 *   --seed N                       random seed (default 1); same seed + options = same level
 *   --count N                      how many distinct levels to produce (default 1)
 *   --arrows MIN-MAX               arrow count range (default scales with the grid)
 *   --length N                     longest arrow in cells (default 5)
 *   --turns N                      most turns per arrow (default 2)
 *   --bend P                       chance of turning at each step, 0..1 (default 0.35)
 *   --budget N                     most difficulty analyses per level (default 1200; bounds run time)
 *   --attempts N                   attempts per level before giving up (default 300)
 *   --id N                         level id for the output (default next free id)
 *   --out PATH                     also write the first level to a .ts file (never overwrites)
 *
 *   npm run levels:plan -- [--plan tools/level-plan.json] [--force] [--only N[,N…]] [--workers N]
 *     generates every level listed in a plan file, in order, each avoiding
 *     near-duplicates of all levels before it, and writes src/levels/levelNN.ts.
 *     Existing files are kept unless --force; --only limits the run to some ids.
 *     Levels 1–300 are released and never regenerated, even with --force.
 *     An entry's `ci: [min, max]` keeps only levels inside that Complexity
 *     Index range (src/core/complexity.ts, docs/complexity-curve.md).
 *     Each entry may list several seeds: the first that produces an acceptable
 *     level (score, free arrows, depth, density, empty area) wins (reproducible).
 *     Entries give `rows` and `cols` (or `size` for a square board).
 *     --workers N tries up to N seeds of a level at once in child processes
 *     and keeps the first seed in plan order that works: the same result as
 *     trying them one by one, only sooner.
 */
import { spawn, type ChildProcess } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { analyzeDifficulty, dependencyGraph, type DifficultyReport } from '../src/core/difficulty';
import { validateLevel } from '../src/core/levelValidation';
import { headOf } from '../src/core/Arrow';
import { Grid } from '../src/core/Grid';
import { traceExit } from '../src/core/PathChecker';
import { createRandom, mixSeed, randomInt } from '../src/core/random';
import type { Fixture, LevelData } from '../src/core/types';
import { fillLevel, type FillOptions } from '../src/levelgen/fillLevel';
import { peelLevel } from '../src/levelgen/peelLevel';
import { generateLevel, isSelfTouching, layoutSimilarity } from '../src/levelgen/generateLevel';
import { LEVELS } from '../src/levels';
import { arrowLabel, levelToMap } from '../src/levels/levelMap';
import { analyzeCore, withArmor, withBombs, withCore, withLocks, withTwins } from '../src/core/solver';
import { RELEASED_LEVELS, complexityIndex, complexityTarget } from '../src/core/complexity';
import { shapeMask } from './shapes';

type Args = Record<string, string | true>;

function parseArgs(argv: string[]): Args {
  const args: Args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) continue;
    const next = argv[i + 1];
    if (next !== undefined && !next.startsWith('--')) {
      args[token.slice(2)] = next;
      i++;
    } else {
      args[token.slice(2)] = true;
    }
  }
  return args;
}

function num(args: Args, key: string, fallback: number): number {
  const value = args[key];
  if (value === undefined) return fallback;
  const n = Number(value);
  if (!Number.isFinite(n)) fail(`--${key} must be a number, got "${String(value)}"`);
  return n;
}

function fail(message: string): never {
  console.error(`✖ ${message}`);
  process.exit(1);
}

const pct = (x: number) => `${Math.round(x * 100)}%`;
const fixed = (x: number) => x.toFixed(2);

function table(headers: string[], rows: (string | number)[][]): string {
  const widths = headers.map((h, i) => Math.max(h.length, ...rows.map((r) => String(r[i]).length)));
  const line = (cells: (string | number)[]) => cells.map((c, i) => String(c).padEnd(widths[i])).join('  ');
  return [line(headers), widths.map((w) => '─'.repeat(w)).join('  '), ...rows.map(line)].join('\n');
}

function summaryRow(level: LevelData, r: DifficultyReport): (string | number)[] {
  return [
    level.id,
    `${level.rows}×${level.cols}`,
    r.exact.arrows,
    pct(r.exact.density),
    r.exact.meanLength.toFixed(1),
    r.exact.largestEmptySquare,
    r.exact.initialFree,
    pct(r.exact.blockedShare),
    r.exact.depth,
    r.exact.blockingRelations,
    r.exact.longRangeBlocks,
    fixed(r.estimated.wrongTapsPerMove),
    r.score,
    r.category,
    complexityIndex(level, r).value.toFixed(1),
    r.lives ? pct(r.lives.random.winRate) : '–',
    r.lives ? pct(r.lives.nearSighted.winRate) : '–',
    r.lives ? fixed(r.lives.random.averageChainClears) : '–',
    r.lives ? r.lives.deceptiveArrows : '–',
    r.lives ? r.lives.riskScore : '–',
  ];
}

const SUMMARY_HEADERS = [
  '#', 'grid', 'arrows', 'fill', 'len', 'gap', 'free', 'blocked', 'depth', 'links', 'far', 'wrong/move', 'score', 'category', 'CI',
  'win rand', 'win near', 'chain', 'decoys', 'risk',
];

/** The Complexity Index part of `levels:analyze -- --level N`, with the planned target for Levels 401–1000. */
function complexityLines(level: LevelData, r: DifficultyReport): string[] {
  const ci = complexityIndex(level, r);
  const target = complexityTarget(level.id);
  return [
    `Complexity Index ${ci.value.toFixed(1)} (${ci.mechanicKinds} mechanic kind(s), ${ci.specialPieces} special piece(s))`,
    ...ci.components.map((c) => `  ${c.name.padEnd(13)} ${fixed(c.value)} × ${c.weight}`),
    target
      ? `  target for this chapter: average ${target.average}, breathers from ${target.floor}, bosses up to ${target.ceiling}`
      : '  no planned target (Levels 1–400 are measured, not planned)',
  ];
}

function details(level: LevelData, r: DifficultyReport): string {
  const e = r.exact;
  const s = r.estimated;
  const g = dependencyGraph(level);
  const lengths = new Map<number, number>();
  level.arrows.forEach((a) => lengths.set(a.cells.length, (lengths.get(a.cells.length) ?? 0) + 1));
  return [
    `Level ${level.id}${level.name ? ` — ${level.name}` : ''} — ${level.rows}×${level.cols} — score ${r.score} (${r.category})`,
    '',
    ...levelToMap(level).map((row) => `  ${row}`),
    '',
    'Exact',
    `  arrows ${e.arrows}, density ${pct(e.density)}, mean length ${e.meanLength.toFixed(1)}, largest empty square ${e.largestEmptySquare}, turns ${e.turns}`,
    `  free at start ${e.initialFree} (${pct(1 - e.blockedShare)}), blocked ${pct(e.blockedShare)}`,
    `  blocking links ${e.blockingRelations} (max ${e.maxBlockers} on one line, ${e.longRangeBlocks} long-range)`,
    `  depth ${e.depth}, waves [${e.waves.join(', ')}]`,
    `  ambiguous joins ${e.ambiguousJoins}`,
    `  arrow lengths ${[...lengths].sort(([a], [b]) => a - b).map(([n, count]) => `${n}: ${count}`).join(', ')}`,
    "Dependency graph (A depends on B when B stands on A's exit line)",
    `  ${g.groups} group(s), largest ${g.largestGroup} arrows; most arrows waiting on one arrow: ${g.maxDependents}`,
    `  critical chain (${g.criticalPath.length}): ${g.criticalPath.join(' → ')}`,
    `  decoys by wave (look free, blocked further on): [${g.decoyShareByWave.map(pct).join(', ')}]`,
    'Estimated (random-tapping player, fixed seed)',
    `  average choices ${fixed(s.averageChoices)}, average free share ${pct(s.averageFreeShare)}, bottleneck ${pct(s.bottleneckShare)}`,
    `  wrong taps per move ${fixed(s.wrongTapsPerMove)}`,
    'Score components (search model)',
    ...r.components.map((c) => `  ${c.name.padEnd(13)} ${fixed(c.value)} × ${c.weight}`),
    ...complexityLines(level, r),
    ...(r.lives
      ? [
          'Lives model (simulated strategies, 3 lives, fixed seed)',
          `  random tapper:  expected mistakes ${fixed(r.lives.random.expectedMistakes)}, finishes ${pct(r.lives.random.winRate)}, chain clears ${fixed(r.lives.random.averageChainClears)}`,
          `  near-sighted:   expected mistakes ${fixed(r.lives.nearSighted.expectedMistakes)}, finishes ${pct(r.lives.nearSighted.winRate)}, chain clears ${fixed(r.lives.nearSighted.averageChainClears)}`,
          `  deceptive arrows (next cell clear, still blocked): ${r.lives.deceptiveArrows}`,
          `  risk score ${r.lives.riskScore} / 100`,
        ]
      : []),
  ].join('\n');
}

function analyze(args: Args): void {
  const only = args.level !== undefined ? num(args, 'level', 0) : null;
  if (only !== null) {
    const level = LEVELS.find((l) => l.id === only) ?? fail(`no level ${only}`);
    console.log(details(level, analyzeDifficulty(level)));
    return;
  }
  if (args.json) {
    const data = LEVELS.map((l) => {
      const report = analyzeDifficulty(l);
      return {
        id: l.id,
        rows: l.rows,
        cols: l.cols,
        ...report,
        complexity: complexityIndex(l, report),
      };
    });
    console.log(JSON.stringify(data, null, 2));
    return;
  }
  const rows = LEVELS.map((l) => summaryRow(l, analyzeDifficulty(l)));
  console.log(table(SUMMARY_HEADERS, rows));
  console.log('\nLayout: fill = share of cells covered by arrows; len = mean arrow length; gap = side of the largest empty square.');
  console.log('Search model: links = blocking relations; far = blockers 3+ cells away; wrong/move = blocked taps per move by a random tapper; score/category = 0–100 search score;');
  console.log('  CI = Complexity Index (0–100): search, depth, arrow count, mechanics and one-life pressure (docs/complexity-curve.md).');
  console.log('Lives model: win rand / win near = share of simulated runs finishing within 3 lives (random / near-sighted tapper);');
  console.log('  chain = arrows cleared by chain reactions per random run; decoys = arrows that look free but are blocked; risk = 0–100 failure risk.');
  console.log('All figures are heuristic estimates from simulated strategies, not measurements of human players.');
}

function validate(): void {
  let problems = 0;
  LEVELS.forEach((level, index) => {
    const issues: string[] = [];
    if (level.id !== index + 1) issues.push(`id ${level.id} at position ${index + 1}`);
    try {
      validateLevel(level);
    } catch (error) {
      issues.push((error as Error).message);
    }
    const report = issues.length === 0 ? analyzeDifficulty(level) : null;
    if (report && report.exact.ambiguousJoins > 0) issues.push(`${report.exact.ambiguousJoins} ambiguous arrow join(s)`);
    LEVELS.forEach((other) => {
      if (other.id > level.id && layoutSimilarity(level, other) > 0.6) issues.push(`very similar to level ${other.id}`);
    });
    if (issues.length) {
      problems++;
      console.log(`✖ level ${level.id}: ${issues.join('; ')}`);
    } else {
      console.log(`✔ level ${level.id}  ${level.rows}×${level.cols}  ${level.arrows.length} arrows  score ${report!.score} (${report!.category})`);
    }
  });
  if (problems) fail(`${problems} level(s) have problems`);
  console.log(`\nAll ${LEVELS.length} levels are valid and solvable.`);
}

/** Options written into a level file (see levelFromMap). */
interface FileOptions {
  readonly revision?: number;
  readonly name?: string;
  readonly outline?: boolean;
  readonly tier?: LevelData['tier'];
  readonly lives?: number;
  /** The level has spiral or hook arrows (see levelFromMap). */
  readonly curls?: boolean;
  /** Map label of the Core Arrow (see levelFromMap). */
  readonly core?: string;
  /** Locks, lock label → key label (see levelFromMap). */
  readonly locks?: Readonly<Record<string, string>>;
  /** Map labels of bomb and armoured arrows (see levelFromMap). */
  readonly bombs?: readonly string[];
  readonly armored?: readonly string[];
  /** Twin pairs as map labels (see levelFromMap). */
  readonly twins?: readonly (readonly [string, string])[];
}

/** ", core route N/M (P%)" for a Core Arrow level, else empty. */
function coreNote(level: LevelData): string {
  const core = analyzeCore(level);
  return core ? `, core route ${core.required}/${level.arrows.length - 1} (${Math.round(core.buried * 100)}%)` : '';
}

/** The level's locks as map labels (lock → key), as levelToMap labels the arrows; undefined without locks. */
function lockLabels(level: LevelData): Record<string, string> | undefined {
  const label = new Map(level.arrows.map((a, i) => [a.id, arrowLabel(i)] as const));
  const locks = level.arrows.filter((a) => a.lockedBy !== undefined).map((a) => [label.get(a.id)!, label.get(a.lockedBy!)!] as const);
  return locks.length > 0 ? Object.fromEntries(locks) : undefined;
}

/** Twin pairs as map labels, each pair once; undefined if none. */
function twinLabels(level: LevelData): [string, string][] | undefined {
  const label = new Map(level.arrows.map((a, i) => [a.id, arrowLabel(i)] as const));
  const pairs = level.arrows.flatMap((a, i) => {
    if (a.twin === undefined) return [];
    const j = level.arrows.findIndex((b) => b.id === a.twin);
    return i < j ? [[label.get(a.id)!, label.get(a.twin)!] as [string, string]] : [];
  });
  return pairs.length > 0 ? pairs : undefined;
}

/** Map labels (as levelToMap labels the arrows) of the arrows with `flag` set; undefined if none. */
function flaggedLabels(level: LevelData, flag: 'bomb' | 'armored'): string[] | undefined {
  const labels = level.arrows.flatMap((a, i) => (a[flag] ? [arrowLabel(i)] : []));
  return labels.length > 0 ? labels : undefined;
}

/** The map label levelToMap gives the level's Core Arrow, if it has one. */
function coreLabel(level: LevelData): string | undefined {
  const index = level.arrows.findIndex((a) => a.core);
  return index < 0 ? undefined : arrowLabel(index);
}

/** A map row inside a single-quoted TypeScript string: a `\` mirror is written `\\`. */
const quoted = (row: string): string => row.replace(/\\/g, '\\\\');

function levelFile(level: LevelData, note: string, o: FileOptions = {}): string {
  const options = [
    o.revision === undefined ? '' : `revision: ${o.revision}`,
    o.name === undefined ? '' : `name: '${o.name}'`,
    o.outline ? 'outline: true' : '',
    o.tier === undefined ? '' : `tier: '${o.tier}'`,
    o.lives === undefined ? '' : `lives: ${o.lives}`,
    o.curls ? 'curls: true' : '',
    o.core === undefined ? '' : `core: '${o.core}'`,
    o.bombs === undefined ? '' : `bombs: [${o.bombs.map((b) => `'${b}'`).join(', ')}]`,
    o.armored === undefined ? '' : `armored: [${o.armored.map((b) => `'${b}'`).join(', ')}]`,
    o.twins === undefined ? '' : `twins: [${o.twins.map(([a, b]) => `['${a}', '${b}']`).join(', ')}]`,
    o.locks === undefined ? '' : `locks: { ${Object.entries(o.locks).map(([lock, key]) => `${lock}: '${key}'`).join(', ')} }`,
  ].filter(Boolean);
  if (options.length === 0) {
    const rows = levelToMap(level).map((row) => `  '${quoted(row)}',`);
    return [`import { levelFromMap } from './levelMap';`, ``, `/** Level ${level.id} — ${note} */`, `export default levelFromMap(${level.id}, [`, ...rows, `]);`, ``].join('\n');
  }
  const rows = levelToMap(level).map((row) => `    '${quoted(row)}',`);
  return [
    `import { levelFromMap } from './levelMap';`,
    ``,
    `/** Level ${level.id} — ${note} */`,
    `export default levelFromMap(`,
    `  ${level.id},`,
    `  [`,
    ...rows,
    `  ],`,
    `  { ${options.join(', ')} },`,
    `);`,
    ``,
  ].join('\n');
}

function generate(args: Args): void {
  const size = num(args, 'size', 7);
  const rows = num(args, 'rows', size);
  const cols = num(args, 'cols', size);
  const minScore = num(args, 'min', 40);
  const maxScore = num(args, 'max', 60);
  const seed = num(args, 'seed', 1);
  const count = num(args, 'count', 1);
  const id = num(args, 'id', LEVELS.length + 1);
  let arrows: { min: number; max: number } | undefined;
  if (typeof args.arrows === 'string') {
    const [lo, hi] = args.arrows.split('-').map(Number);
    if (!Number.isFinite(lo) || !Number.isFinite(hi)) fail('--arrows must look like 10-16');
    arrows = { min: lo, max: hi };
  }

  const produced: LevelData[] = [];
  for (let n = 0; n < count; n++) {
    const runSeed = seed + n * 1000;
    const result = generateLevel({
      rows,
      cols,
      minScore,
      maxScore,
      seed: runSeed,
      id,
      arrows,
      maxLength: num(args, 'length', 5),
      maxTurns: num(args, 'turns', 2),
      turnChance: num(args, 'bend', 0.35),
      workBudget: num(args, 'budget', 1200),
      attempts: num(args, 'attempts', 300),
      avoid: [...LEVELS, ...produced],
    });
    if (!result.ok) fail(`seed ${runSeed}: ${result.reason}`);
    produced.push(result.level);

    const note = `generated (seed ${runSeed}, attempt ${result.attempt}), score ${result.report.score} (${result.report.category}). Review before adding.`;
    console.log(`\n${'═'.repeat(60)}\n${details(result.level, result.report)}\n`);
    console.log('── level file ──');
    console.log(levelFile(result.level, note));

    if (n === 0 && typeof args.out === 'string') {
      const target = path.resolve(args.out);
      if (fs.existsSync(target)) fail(`${target} already exists; not overwriting`);
      fs.writeFileSync(target, levelFile(result.level, note));
      console.log(`Wrote ${target}`);
    }
  }
}

interface PlanEntry {
  readonly id: number;
  /** Square board (older plans); `rows`/`cols` win when given. */
  readonly size?: number;
  readonly rows?: number;
  readonly cols?: number;
  readonly arrows: readonly [number, number];
  readonly length: number;
  readonly turns: number;
  readonly bend?: number;
  readonly score: readonly [number, number];
  readonly seeds: readonly number[];
  /** Most arrows free at the start (optional). */
  readonly maxFree?: number;
  /** Accepted dependency depth range (optional). */
  readonly depth?: readonly [number, number];
  readonly minLength?: number;
  readonly lengthWeight?: number;
  readonly minDensity?: number;
  readonly maxEmptySquare?: number;
  /**
   * Use the fill-first generator (levelgen/fillLevel.ts): the board is covered
   * with paths first, then made solvable. Gives near-full coverage.
   */
  readonly fill?: boolean;
  /**
   * With `fill`: choose the heads in solving order instead of repairing
   * random ones (levelgen/peelLevel.ts). Solvable by construction and much
   * faster on big, deep boards; mechanics and the CI are checked on every
   * candidate on target, so a seed doesn't end on its first miss.
   */
  readonly peel?: boolean;
  /** Peel mode: head orders tried per partition (peelLevel variants; default 12). */
  readonly variants?: number;
  /** Fill mode: lowest accepted share of covered cells (default 0.97). */
  readonly minCoverage?: number;
  /** Fill mode: lowest accepted average arrow length. */
  readonly minMeanLength?: number;
  /** Fill mode: highest share of arrows shorter than minLength. */
  readonly maxShortShare?: number;
  /** Fill mode: longest straight run before an arrow must turn. */
  readonly maxStraight?: number;
  /** Fill mode: partitions tried per seed (default 60). */
  readonly attempts?: number;
  /** Fill mode: flip/split rounds to make a partition solvable (default 400; large boards need more). */
  readonly repairRounds?: number;
  /** Fill mode: head flips tried to lengthen the dependency chain (fillLevel deepenSteps; default 0). */
  readonly deepen?: number;
  /** Fill mode: score-steering edits per attempt (default 200; each one is a full analysis, slow on large boards). */
  readonly refineSteps?: number;
  /** Fill mode: share of paths allowed to curl into spiral and hook arrows (fillLevel curlChance; default 0). */
  readonly curl?: number;
  /** Fill mode: bottleneck, highest average share of free arrows during a solve (fillLevel maxFreeShare). */
  readonly maxFreeShare?: number;
  /** Fill mode: long blockers, lowest share of blocking links from 3+ cells away (fillLevel minLongRangeShare). */
  readonly minLongRange?: number;
  /** Display name written into the level file (see LevelData.name). */
  readonly name?: string;
  /** Fill mode: fill only this shape from tools/shapes.ts (the level then draws only its outline's cells). */
  readonly shape?: string;
  /** The level's tier in the campaign rhythm, written into the file (see LevelData.tier). */
  readonly tier?: LevelData['tier'];
  /** Layout revision written into the file (see LevelData.revision). */
  readonly revision?: number;
  /** Lives at the start, written into the file (see LevelData.lives): 1 for a one-life level. */
  readonly lives?: number;
  /**
   * A Core Arrow level: after generating, the arrow whose route (arrows that
   * must leave before it can) is closest to the middle of this range, as a
   * share of the other arrows, becomes the core (see solver withCore). A seed
   * whose level has no arrow in the range is skipped.
   */
  readonly core?: readonly [number, number];
  /** Mirrors placed at random from the seed (see planFixtures). */
  readonly mirrors?: number;
  /** Wall bars (1–3 cells each) placed at random from the seed. */
  readonly walls?: number;
  /** Lowest share of arrows whose way out a mirror turns; seeds below it are skipped. */
  readonly minTurnedShare?: number;
  /** Portal pairs placed at random from the seed (see planFixtures). */
  readonly portals?: number;
  /** Lowest share of arrows whose way out runs through a portal; seeds below it are skipped. */
  readonly minPortalShare?: number;
  /** Twin pairs added after generating (see solver withTwins); seeds where they don't fit are skipped. */
  readonly twins?: number;
  /** Lock pairs added after generating (see solver withLocks); seeds where they don't fit are skipped. */
  readonly locks?: number;
  /** Bomb arrows marked after generating (see solver withBombs). */
  readonly bombs?: number;
  /** Armoured arrows marked after generating (see solver withArmor). */
  readonly armor?: number;
  /**
   * Accepted Complexity Index range (src/core/complexity.ts), measured on the
   * finished level (mechanics and lives included); seeds outside it are
   * skipped. complexityTarget gives the planned curve for Levels 401–1000.
   */
  readonly ci?: readonly [number, number];
  readonly note?: string;
}

type Made = {
  level: LevelData;
  report: DifficultyReport;
  seed: number;
  attempt: number;
};

function entrySize(entry: PlanEntry): { rows: number; cols: number } {
  const rows = entry.rows ?? entry.size ?? fail(`Level ${entry.id}: no rows/size`);
  const cols = entry.cols ?? entry.size ?? fail(`Level ${entry.id}: no cols/size`);
  return { rows, cols };
}

/**
 * The walls and mirrors for one seed of a plan entry (none unless it asks
 * for `walls` or `mirrors`). Placed at random from the seed, inside the
 * board's border and the shape, never next to another piece: mirrors one
 * cell each with a random slope, walls as short bars of 1–3 cells.
 */
function planFixtures(entry: PlanEntry, rows: number, cols: number, seed: number): Fixture[] | undefined {
  if (!entry.walls && !entry.mirrors && !entry.portals) return undefined;
  const random = createRandom(mixSeed(seed, 0xf1c7));
  const mask = entry.shape === undefined ? undefined : shapeMask(entry.shape, rows, cols);
  const out: Fixture[] = [];
  const taken = new Set<string>();
  const inside = (r: number, c: number) => r >= 1 && r < rows - 1 && c >= 1 && c < cols - 1 && (!mask || mask[r][c] === '#');
  const crowded = (r: number, c: number) => {
    for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (taken.has(`${r + dr},${c + dc}`)) return true;
    return false;
  };
  for (let i = 0; i < (entry.mirrors ?? 0); i++) {
    for (let tries = 0; tries < 400; tries++) {
      const r = randomInt(random, 1, rows - 2);
      const c = randomInt(random, 1, cols - 2);
      if (!inside(r, c) || crowded(r, c)) continue;
      out.push({
        kind: 'mirror',
        cell: { row: r, col: c },
        slope: random() < 0.5 ? '/' : '\\',
      });
      taken.add(`${r},${c}`);
      break;
    }
  }
  // Portals: the two cells of a pair far apart, so the jump matters.
  const far = Math.max(3, Math.floor((rows + cols) / 3));
  for (let i = 0; i < (entry.portals ?? 0); i++) {
    for (let tries = 0; tries < 800; tries++) {
      const a = {
        row: randomInt(random, 1, rows - 2),
        col: randomInt(random, 1, cols - 2),
      };
      const b = {
        row: randomInt(random, 1, rows - 2),
        col: randomInt(random, 1, cols - 2),
      };
      if (Math.abs(a.row - b.row) + Math.abs(a.col - b.col) < far) continue;
      if (!inside(a.row, a.col) || !inside(b.row, b.col) || crowded(a.row, a.col) || crowded(b.row, b.col)) continue;
      out.push({ kind: 'portal', cell: a, to: b }, { kind: 'portal', cell: b, to: a });
      taken.add(`${a.row},${a.col}`).add(`${b.row},${b.col}`);
      break;
    }
  }
  for (let i = 0; i < (entry.walls ?? 0); i++) {
    for (let tries = 0; tries < 400; tries++) {
      const length = randomInt(random, 1, 3);
      const across = random() < 0.5;
      const r = randomInt(random, 1, rows - 2);
      const c = randomInt(random, 1, cols - 2);
      const cells = Array.from({ length }, (_, k) => (across ? { row: r, col: c + k } : { row: r + k, col: c }));
      if (!cells.every((x) => inside(x.row, x.col) && !crowded(x.row, x.col))) continue;
      for (const cell of cells) {
        out.push({ kind: 'wall', cell });
        taken.add(`${cell.row},${cell.col}`);
      }
      break;
    }
  }
  return out;
}

/** One seed of one plan entry: the level it makes, or why it made none. */
function trySeed(entry: PlanEntry, seed: number, known: readonly LevelData[]): Made | string {
  const { rows, cols } = entrySize(entry);
  const avoid = known.filter((l) => l.id !== entry.id);
  const finish = (level: LevelData, report: DifficultyReport) => finishLevel(entry, seed, level, report);
  const fillOptions = (): FillOptions => ({
    rows,
    cols,
    minScore: entry.score[0],
    maxScore: entry.score[1],
    seed,
    id: entry.id,
    depth: entry.depth,
    maxInitialFree: entry.maxFree,
    minLength: entry.minLength,
    maxLength: entry.length,
    maxTurns: entry.turns,
    turnChance: entry.bend,
    minCoverage: entry.minCoverage,
    minMeanLength: entry.minMeanLength,
    maxShortShare: entry.maxShortShare,
    maxStraight: entry.maxStraight,
    attempts: entry.attempts,
    repairRounds: entry.repairRounds,
    deepenSteps: entry.deepen,
    refineSteps: entry.refineSteps,
    curlChance: entry.curl,
    maxFreeShare: entry.maxFreeShare,
    minLongRangeShare: entry.minLongRange,
    mask: entry.shape === undefined ? undefined : shapeMask(entry.shape, rows, cols),
    fixtures: planFixtures(entry, rows, cols, seed),
    avoid,
  });
  if (entry.fill && entry.peel) {
    const peeled = peelLevel({
      ...fillOptions(),
      variants: entry.variants,
      finish,
    });
    if (!peeled.ok) return `failed (${peeled.reason})`;
    return {
      level: peeled.level,
      report: peeled.report,
      seed,
      attempt: peeled.attempt,
    };
  }
  const result = entry.fill
    ? fillLevel(fillOptions())
    : generateLevel({
        rows,
        cols,
        minScore: entry.score[0],
        maxScore: entry.score[1],
        seed,
        id: entry.id,
        arrows: { min: entry.arrows[0], max: entry.arrows[1] },
        maxLength: entry.length,
        maxTurns: entry.turns,
        turnChance: entry.bend ?? 0.35,
        attempts: 120,
        workBudget: 900,
        avoid,
        maxInitialFree: entry.maxFree,
        minLength: entry.minLength,
        lengthWeight: entry.lengthWeight,
        minDensity: entry.minDensity,
        maxEmptySquare: entry.maxEmptySquare,
      });
  if (!result.ok) return `failed (${result.reason.split('. Try')[0]})`;
  const done = finish(result.level, result.report);
  return typeof done === 'string' ? done : { ...done, seed, attempt: result.attempt };
}

/** The plan entry's checks and mechanics on a generated level: the finished level and its report, or why it is rejected. */
function finishLevel(entry: PlanEntry, seed: number, generated: LevelData, generatedReport: DifficultyReport): { level: LevelData; report: DifficultyReport } | string {
  const depth = generatedReport.exact.depth;
  if (entry.depth && (depth < entry.depth[0] || depth > entry.depth[1])) return `depth ${depth} outside ${entry.depth.join('–')}`;
  if (entry.minTurnedShare !== undefined) {
    const share = turnedShare(generated);
    if (share < entry.minTurnedShare) return `only ${Math.round(share * 100)}% of arrows turned by a mirror (wanted ${Math.round(entry.minTurnedShare * 100)}%)`;
  }
  if (entry.minPortalShare !== undefined) {
    const share = portalShare(generated);
    if (share < entry.minPortalShare) return `only ${Math.round(share * 100)}% of arrows go through a portal (wanted ${Math.round(entry.minPortalShare * 100)}%)`;
  }
  let level = generated;
  if (entry.locks) {
    const locked = withLocks(level, entry.locks, createRandom(mixSeed(seed, 0x10c5)));
    if (!locked) return `has no room for ${entry.locks} lock pairs`;
    level = locked;
  }
  // The core first, so bombs can keep away from it (a blast would win the level at once).
  if (entry.core) {
    const cored = withCore(level, entry.core[0], entry.core[1]);
    if (!cored) return `has no arrow buried ${entry.core.join('–')}`;
    level = cored;
  }
  // Twins after the core and locks: a twin carries no other marker.
  if (entry.twins) {
    const twinned = withTwins(level, entry.twins, createRandom(mixSeed(seed, 0x7a1)));
    if (!twinned) return `has no room for ${entry.twins} twin pairs`;
    level = twinned;
  }
  if (entry.bombs) level = withBombs(level, entry.bombs, createRandom(mixSeed(seed, 0xb0b)));
  if (entry.armor) level = withArmor(level, entry.armor, createRandom(mixSeed(seed, 0xa4a)));
  // Locks change the solve: measure the level as it will be played.
  const report = entry.locks || entry.bombs || entry.twins ? analyzeDifficulty(level, { lives: false }) : generatedReport;
  if (entry.ci) {
    // Measured as it will be played: the entry's lives are written into the file later.
    const ci = complexityIndex({ ...level, lives: entry.lives }, report).value;
    if (ci < entry.ci[0] || ci > entry.ci[1]) return `CI ${ci.toFixed(1)} outside ${entry.ci.join('–')}`;
  }
  return { level, report };
}

/** Share of a level's arrows whose way out runs through at least one portal. */
function portalShare(level: LevelData): number {
  if (!level.fixtures?.some((f) => f.kind === 'portal') || level.arrows.length === 0) return 0;
  const grid = new Grid(level.rows, level.cols, level.fixtures);
  const through = level.arrows.filter((a) => traceExit(headOf(a), a.direction, level.rows, level.cols, (c) => grid.fixtureAt(c)).turns.some((t) => t.to));
  return through.length / level.arrows.length;
}

/** Share of a level's arrows whose way out is turned by at least one mirror. */
function turnedShare(level: LevelData): number {
  if (!level.fixtures?.length || level.arrows.length === 0) return 0;
  const grid = new Grid(level.rows, level.cols, level.fixtures);
  const turned = level.arrows.filter((a) => traceExit(headOf(a), a.direction, level.rows, level.cols, (c) => grid.fixtureAt(c)).turns.some((t) => !t.to));
  return turned.length / level.arrows.length;
}

/** Child process for --workers: one seed of one entry, result written as JSON. */
function seedWorker(args: Args): void {
  const file = path.resolve(String(args.plan));
  const entries = JSON.parse(fs.readFileSync(file, 'utf8')) as PlanEntry[];
  const entry = entries.find((e) => e.id === Number(args.id)) ?? fail(`no plan entry ${String(args.id)}`);
  const extra = typeof args.known === 'string' && fs.existsSync(args.known) ? (JSON.parse(fs.readFileSync(args.known, 'utf8')) as LevelData[]) : [];
  const known = [...LEVELS.filter((l) => !extra.some((x) => x.id === l.id)), ...extra];
  const result = trySeed(entry, Number(args.seed), known);
  fs.writeFileSync(String(args.out), JSON.stringify(result));
}

/**
 * Runs an entry's seeds in up to `workers` child processes at once and keeps
 * the first seed in plan order that makes a level, so the result is the same
 * as trying them one after another, only sooner.
 */
async function seedsInParallel(entry: PlanEntry, file: string, known: readonly LevelData[], workers: number, seedMinutes = 0): Promise<Made | null> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `level${entry.id}-`));
  const knownFile = path.join(dir, 'known.json');
  fs.writeFileSync(knownFile, JSON.stringify(known.filter((l) => !LEVELS.includes(l))));
  const results: (Made | string | undefined)[] = entry.seeds.map(() => undefined);
  const running = new Map<number, ChildProcess>();
  let next = 0;
  let logged = 0;
  try {
    return await new Promise<Made | null>((resolve, reject) => {
      const settle = (): boolean => {
        // Report finished failures in seed order; stop at the first success with no unfinished seed before it.
        while (logged < results.length && results[logged] !== undefined) {
          const r = results[logged]!;
          if (typeof r !== 'string') {
            running.forEach((child) => child.kill());
            resolve(r);
            return true;
          }
          console.log(`Level ${entry.id}: seed ${entry.seeds[logged]} ${r}`);
          logged++;
        }
        if (logged === results.length) {
          resolve(null);
          return true;
        }
        return false;
      };
      const launch = (): void => {
        while (running.size < workers && next < entry.seeds.length) {
          const index = next++;
          const out = path.join(dir, `seed-${index}.json`);
          const child = spawn(process.execPath, [process.argv[1], 'seed', '--plan', file, '--id', String(entry.id), '--seed', String(entry.seeds[index]), '--out', out, '--known', knownFile], { stdio: 'inherit' });
          running.set(index, child);
          // --seed-minutes: a seed that runs longer is stopped and counts as failed, so one slow seed can't hold up a level.
          const limit = seedMinutes > 0 ? setTimeout(() => child.kill(), seedMinutes * 60_000) : undefined;
          child.on('exit', () => clearTimeout(limit));
          child.on('error', reject);
          child.on('exit', () => {
            running.delete(index);
            if (!fs.existsSync(out)) {
              results[index] = results[index] ?? 'stopped';
            } else {
              results[index] = JSON.parse(fs.readFileSync(out, 'utf8')) as Made | string;
            }
            if (!settle()) launch();
          });
        }
      };
      launch();
    });
  } finally {
    running.forEach((child) => child.kill());
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

/** Generates a series of permanent levels from a plan file (offline; review the output before shipping). */
async function plan(args: Args): Promise<void> {
  const file = path.resolve(typeof args.plan === 'string' ? args.plan : 'tools/level-plan.json');
  const entries = JSON.parse(fs.readFileSync(file, 'utf8')) as PlanEntry[];
  const force = args.force === true;
  const workers = num(args, 'workers', 1);
  const keepGoing = args['keep-going'] === true;
  const only = typeof args.only === 'string' ? new Set(args.only.split(',').map(Number)) : null;
  const known: LevelData[] = [...LEVELS];
  for (const entry of entries) {
    if (only && !only.has(entry.id)) continue;
    const { rows, cols } = entrySize(entry);
    const target = path.resolve('src/levels', `level${String(entry.id).padStart(2, '0')}.ts`);
    const existing = LEVELS.find((l) => l.id === entry.id);
    if (entry.id <= RELEASED_LEVELS && (force || !existing)) {
      fail(`Level ${entry.id}: Levels 1–${RELEASED_LEVELS} are released (saved progress is stored by level number) and are never regenerated`);
    }
    if (existing && !force) {
      console.log(`Level ${entry.id}: already in the game, skipped`);
      continue;
    }
    const started = Date.now();
    let made: Made | null = null;
    if (workers > 1) {
      made = await seedsInParallel(entry, file, known, workers, num(args, 'seed-minutes', 0));
    } else {
      for (const seed of entry.seeds) {
        const result = trySeed(entry, seed, known);
        if (typeof result !== 'string') {
          made = result;
          break;
        }
        console.log(`Level ${entry.id}: seed ${seed} ${result}`);
      }
    }
    if (!made) {
      // --keep-going: report it and go on with the next entry (rerun it later with --only).
      if (keepGoing) {
        console.log(`✖ Level ${entry.id}: no seed produced a level; adjust the plan`);
        continue;
      }
      fail(`Level ${entry.id}: no seed produced a level; adjust the plan`);
    }
    const { level, report, seed, attempt } = made;
    const stale = known.findIndex((l) => l.id === level.id);
    if (stale >= 0) known.splice(stale, 1); // later entries must differ from the new layout, not the old one
    known.push(level);
    const note = `${entry.note ? `${entry.note}, ` : ''}generated from tools/level-plan.json (seed ${seed}, attempt ${attempt}), score ${report.score} (${report.category}).`;
    if (fs.existsSync(target) && !force) fail(`${target} already exists; use --force to replace it`);
    fs.writeFileSync(target, levelFile(level, note, { revision: entry.revision, name: entry.name, outline: entry.shape !== undefined, tier: entry.tier, lives: entry.lives, curls: level.arrows.some((a) => isSelfTouching(a.cells)), core: coreLabel(level), locks: lockLabels(level), bombs: flaggedLabels(level, 'bomb'), armored: flaggedLabels(level, 'armored'), twins: twinLabels(level) }));
    const turned = level.fixtures?.length ? `, ${level.fixtures.length} fixtures, ${Math.round(turnedShare(level) * 100)}% of arrows turned, ${Math.round(portalShare(level) * 100)}% through a portal` : '';
    const twins = level.arrows.filter((a) => a.twin !== undefined).length / 2;
    console.log(
      `Level ${entry.id}: ${rows}×${cols}, ${level.arrows.length} arrows, score ${report.score}, CI ${complexityIndex(level, report).value.toFixed(1)}, depth ${report.exact.depth}, free ${report.exact.initialFree}, density ${Math.round(report.exact.density * 100)}%, mean length ${report.exact.meanLength.toFixed(1)}, empty square ${report.exact.largestEmptySquare}${coreNote(level)}${turned}${twins > 0 ? `, ${twins} twin pairs` : ''} (${((Date.now() - started) / 1000).toFixed(1)} s) → ${path.relative(process.cwd(), target)}`,
    );
  }
}

const [command, ...rest] = process.argv.slice(2);
const args = parseArgs(rest);
switch (command) {
  case 'analyze':
    analyze(args);
    break;
  case 'validate':
    validate();
    break;
  case 'generate':
    generate(args);
    break;
  case 'plan':
    void plan(args);
    break;
  case 'seed': // a child of `plan --workers N`
    seedWorker(args);
    break;
  default:
    console.log('Usage: levels <analyze|validate|generate|plan> [options]   (see tools/levels.ts for options)');
    process.exit(command ? 1 : 0);
}

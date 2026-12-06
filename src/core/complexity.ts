/*
 * Complexity Index (CI): one 0–100 number for how much a level asks of the
 * player, used to plan Levels 401–1000 (docs/complexity-curve.md).
 *
 * The search score in difficulty.ts saturates after Level 40 (almost every
 * later level scores 70+), so on its own it can't order Levels 40–400 or
 * steer later ones. The CI combines it with the dependency depth, the arrow
 * count and the rules a level uses. Rules weigh heavily on purpose: from
 * World 5 on, complexity should grow through mechanics and depth, not size.
 *
 * Offline tooling only: the game never reads it. It is a heuristic chosen by
 * judgement, not fitted to player data; refit the weights once real play
 * data (time per level, blocked taps) exists.
 */
import type { DifficultyReport } from './difficulty';
import type { LevelData } from './types';

/** Levels already on Google Play (1.2.0): their layouts are final. */
export const RELEASED_LEVELS = 400;

export interface ComplexityComponent {
  readonly name: 'search' | 'depth' | 'reading' | 'rules' | 'pressure';
  /** 0..1 after normalisation. */
  readonly value: number;
  readonly weight: number;
}

export interface ComplexityReport {
  /** 0..100, one decimal. */
  readonly value: number;
  readonly components: readonly ComplexityComponent[];
  /** Distinct mechanics used: Core, walls/mirrors, locks, bombs, armour, portals, twins. */
  readonly mechanicKinds: number;
  /** Special pieces: core, lock pairs, bombs, armoured arrows, walls, mirrors, portal pairs, twin pairs. */
  readonly specialPieces: number;
}

const saturate = (x: number, half: number): number => x / (x + half);

/** Arrow count of a board where reading load counts as full (log scale). */
const FULL_READING_ARROWS = 150;

export function complexityIndex(level: LevelData, report: DifficultyReport): ComplexityReport {
  const fixtures = level.fixtures ?? [];
  const core = level.arrows.some((a) => a.core) ? 1 : 0;
  const locks = level.arrows.filter((a) => a.lockedBy !== undefined).length;
  const bombs = level.arrows.filter((a) => a.bomb).length;
  const armor = level.arrows.filter((a) => a.armored).length;
  const portals = fixtures.filter((f) => f.kind === 'portal').length / 2;
  const boardPieces = fixtures.length - portals * 2;
  const twins = level.arrows.filter((a) => a.twin !== undefined).length / 2;
  const kinds = [core > 0, boardPieces > 0, locks > 0, bombs > 0, armor > 0, portals > 0, twins > 0].filter(Boolean).length;
  // A portal pair or a twin pair counts as one piece.
  const pieces = core + locks + bombs + armor + boardPieces + portals + twins;

  const rules = Math.min(1, 0.22 * kinds + 0.12 * Math.max(0, kinds - 1) + 0.3 * saturate(pieces, 12));
  const components: ComplexityComponent[] = [
    { name: 'search', value: report.score / 100, weight: 30 },
    { name: 'depth', value: saturate(Math.max(0, report.exact.depth - 1), 15), weight: 20 },
    { name: 'reading', value: Math.min(1, Math.log2(1 + level.arrows.length) / Math.log2(1 + FULL_READING_ARROWS)), weight: 15 },
    { name: 'rules', value: pieces === 0 ? 0 : rules, weight: 25 },
    { name: 'pressure', value: level.lives === 1 ? 1 : 0, weight: 10 },
  ];
  const value = components.reduce((sum, c) => sum + c.value * c.weight, 0);
  return { value: Math.round(value * 10) / 10, components, mechanicKinds: kinds, specialPieces: pieces };
}

export interface ComplexityTarget {
  /** Planned average CI of the level's chapter (20 levels). */
  readonly average: number;
  /** Lowest CI a breather or tutorial should go in this world. */
  readonly floor: number;
  /** Highest CI a very hard level or boss should reach in this world. */
  readonly ceiling: number;
}

/**
 * Target curve per world of 100 levels (docs/complexity-curve.md): chapter
 * averages rise linearly from `start` to `end` across the world. Raised in
 * December 2026 (about +4 on averages, +5 on floors) after closed testers
 * found the early campaign too easy: from Level 401 on, even breathers and
 * tutorials ask more.
 */
export const WORLD_TARGETS: readonly { readonly first: number; readonly start: number; readonly end: number; readonly floor: number; readonly ceiling: number }[] = [
  { first: 401, start: 66, end: 70, floor: 50, ceiling: 84 },
  { first: 501, start: 69, end: 73, floor: 53, ceiling: 86 },
  { first: 601, start: 72, end: 76, floor: 55, ceiling: 88 },
  { first: 701, start: 75, end: 79, floor: 57, ceiling: 90 },
  { first: 801, start: 78, end: 82, floor: 59, ceiling: 92 },
  { first: 901, start: 81, end: 86, floor: 61, ceiling: 95 },
];

/** The planned CI for a level, or null for Levels 1–400 (measured, not planned) and beyond 1000. */
export function complexityTarget(levelId: number): ComplexityTarget | null {
  const world = WORLD_TARGETS.find((w) => levelId >= w.first && levelId < w.first + 100);
  if (!world) return null;
  const chapter = Math.floor((levelId - world.first) / 20); // 0..4
  const average = world.start + ((world.end - world.start) * chapter) / 4;
  return { average: Math.round(average * 10) / 10, floor: world.floor, ceiling: world.ceiling };
}

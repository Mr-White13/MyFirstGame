import { createRandom, mixSeed, type Random } from '../core/random';
import type { LevelData } from '../core/types';
import type { DayKey } from '../daily/dayKey';
import { REVISION_2_LAYOUTS, STEP_12_LEVELS, STEP_13_LEVELS, STEP_14_LEVELS } from '../levels/archive';

/** Challenges per competition day. */
export const CHALLENGES_PER_DAY = 3;
/** Energy Arrows in every challenge: 3 × 4 = 12 points a day at most. */
export const ENERGY_PER_CHALLENGE = 4;
export const MAX_DAILY_POINTS = CHALLENGES_PER_DAY * ENERGY_PER_CHALLENGE;
/** Only layouts with at least this many arrows are used, so Energy Arrows stay a minority. */
export const MIN_CHALLENGE_ARROWS = 10;

/**
 * Versions of the layout pool. A competition day remembers the version it
 * started with, so a game update that adds levels never changes the
 * challenges of a day already in progress (and the Energy Arrows already
 * collected keep matching). The new pool applies from the next day.
 *
 * 1: levels 4–10 (the original ten levels).
 * 2: levels with 10+ arrows on boards up to 12×12 (levels 4–20): daily
 *    challenges stay quick and playable without zooming.
 * 3: the same rule after levels 1–10 were rebalanced (Step 12: levels 6–20).
 * 4: the Step 13 redesign: 10+ arrows on boards up to 11 columns and 15 rows
 *    (tall portrait boards), so challenges still fit a phone without zooming.
 * 5: the same rule on the Step 14 full-coverage levels (levels 4–21).
 * 6: the same rule on the 100-level campaign (normal and hard levels small
 *    enough for a phone without zooming).
 * 7: harder days (tester feedback: pool 6 was too easy). One challenge from
 *    each of three bands, so the day ramps up: 1 from levels 33–100, 2 from
 *    levels 101–300, 3 from levels 302–400 (walls, mirrors, locks, bombs and
 *    armour; never a Core Arrow). Very hard levels (the giant boards) stay
 *    out, and every challenge has the normal STARTING_LIVES (one-life levels
 *    lose their `lives`): the layouts themselves are unchanged.
 *
 * Pools 1–5 draw from frozen copies of the layouts they were defined on
 * (levels/archive), never from the current levels, so a day that began
 * before a redesign keeps its exact layouts and Energy Arrow ids.
 */
export interface ChallengePoolVersion {
  /** Every layout this version can use (all bands together when `bands` is set). */
  readonly eligible: (level: LevelData) => boolean;
  /** Frozen layouts this version draws from, in id order; the current levels when absent. */
  readonly source?: readonly LevelData[];
  /**
   * One filter per challenge number (CHALLENGES_PER_DAY of them): challenge
   * `n` is drawn from band `n - 1` only. Absent: three different layouts
   * from the whole pool, in level order (pools 1–6).
   */
  readonly bands?: readonly ((level: LevelData) => boolean)[];
}

const atLeastTen = (l: LevelData) => l.arrows.length >= MIN_CHALLENGE_ARROWS;
/**
 * Core Arrow levels and levels with walls, mirrors, portals, locks, bombs, armour or twins never become
 * challenges: the core would end a challenge before its Energy Arrows could
 * be collected, and keeping both out leaves every day's challenges exactly
 * as they were before Levels 301+.
 */
const phoneSized = (l: LevelData) => atLeastTen(l) && l.cols <= 11 && l.rows <= 15 && !l.arrows.some((a) => a.core) && !l.fixtures?.length && !l.arrows.some((a) => a.lockedBy !== undefined || a.bomb || a.armored || a.twin !== undefined);
const maxTwelve = (l: LevelData) => atLeastTen(l) && Math.max(l.rows, l.cols) <= 12;
/** Pool 7: no Core Arrow (it would end a challenge before its Energy Arrows were collected) and no giant board. */
const notCoreOrGiant = (l: LevelData) => l.tier !== 'very hard' && !l.arrows.some((a) => a.core);
const HARD_BANDS: readonly ((level: LevelData) => boolean)[] = [
  (l) => l.id >= 33 && l.id <= 100 && notCoreOrGiant(l),
  (l) => l.id >= 101 && l.id <= 300 && notCoreOrGiant(l),
  // 30+ arrows: leaves out the small boards that first teach each mechanic.
  (l) => l.id >= 302 && l.id <= 400 && l.arrows.length >= 30 && notCoreOrGiant(l),
];
const byId = (a: LevelData, b: LevelData) => a.id - b.id;
const REVISION_2 = [...REVISION_2_LAYOUTS.values()].sort(byId);

export const CHALLENGE_POOLS: Readonly<Record<number, ChallengePoolVersion>> = {
  1: { eligible: (l) => l.id <= 10 && atLeastTen(l), source: REVISION_2 },
  2: { eligible: maxTwelve, source: [...REVISION_2, ...STEP_12_LEVELS.filter((l) => l.id > 10)] },
  3: { eligible: maxTwelve, source: STEP_12_LEVELS },
  4: { eligible: phoneSized, source: STEP_13_LEVELS },
  5: { eligible: phoneSized, source: STEP_14_LEVELS },
  6: { eligible: phoneSized },
  7: { eligible: (l) => HARD_BANDS.some((band) => band(l)), bands: HARD_BANDS },
};
export const CURRENT_POOL = 7;
export const isPoolVersion = (v: unknown): v is number => typeof v === 'number' && v in CHALLENGE_POOLS;

/** One of the day's three Daily League challenges. */
export interface DailyChallenge {
  /** Stable id: `<date>:<number>:L<source level>`, the same on every refresh. */
  readonly id: string;
  readonly date: DayKey;
  /** 1, 2 or 3. */
  readonly number: number;
  /** The curated level whose layout it reuses (unchanged). */
  readonly sourceLevelId: number;
  /** Ids of the four arrows that are Energy Arrows today. */
  readonly energyArrowIds: readonly string[];
  /** The playable level: the source layout with `energy` set on four arrows. */
  readonly level: LevelData;
}

/** Turns a day key into a 32-bit seed (FNV-1a over its characters). */
export function daySeed(day: DayKey): number {
  return mixSeed(...[...day].map((c) => c.charCodeAt(0)));
}

function shuffled<T>(items: readonly T[], random: Random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The levels a pool version draws from. */
export function challengePool(levels: readonly LevelData[], pool = CURRENT_POOL): LevelData[] {
  const { eligible, source } = CHALLENGE_POOLS[pool] ?? CHALLENGE_POOLS[CURRENT_POOL];
  return (source ?? levels).filter(eligible);
}

/**
 * The day's three challenges, chosen deterministically from the date:
 * three different layouts from the pool (ordered by level, so challenge 1 is
 * the easiest of the three), each with four distinct arrows marked as Energy
 * Arrows. The layouts themselves are never changed: same cells, directions
 * and ids, so blocking, chains and solvability are exactly the original
 * level's, and every Energy Arrow is collectible because every arrow leaves
 * the board in a solved level.
 */
export function dailyChallenges(day: DayKey, levels: readonly LevelData[], poolVersion = CURRENT_POOL): DailyChallenge[] {
  const pool = challengePool(levels, poolVersion);
  if (pool.length < CHALLENGES_PER_DAY) throw new Error(`Need ${CHALLENGES_PER_DAY} levels with ${MIN_CHALLENGE_ARROWS}+ arrows for daily challenges`);
  const random = createRandom(daySeed(day));
  const bands = (CHALLENGE_POOLS[poolVersion] ?? CHALLENGE_POOLS[CURRENT_POOL]).bands;
  const picked = bands
    ? bands.map((band) => {
        const options = pool.filter(band);
        if (options.length === 0) throw new Error(`Daily challenge pool ${poolVersion} has an empty band`);
        return options[Math.floor(random() * options.length)];
      })
    : shuffled(pool, random)
        .slice(0, CHALLENGES_PER_DAY)
        .sort((a, b) => a.id - b.id);
  return picked.map((source, index) => {
    const energy = shuffled(
      source.arrows.map((a) => a.id),
      random,
    ).slice(0, ENERGY_PER_CHALLENGE);
    const marked = new Set(energy);
    const number = index + 1;
    return {
      id: `${day}:${number}:L${source.id}`,
      date: day,
      number,
      sourceLevelId: source.id,
      energyArrowIds: source.arrows.filter((a) => marked.has(a.id)).map((a) => a.id), // in level order
      level: challengeLevel(source, marked),
    };
  });
}

/** The playable challenge: the source layout with its Energy Arrows marked, and always the normal lives. */
function challengeLevel(source: LevelData, energy: ReadonlySet<string>): LevelData {
  const { lives: _oneLife, ...rest } = source;
  return { ...rest, arrows: source.arrows.map((a) => (energy.has(a.id) ? { ...a, energy: true } : a)) };
}

/** Unique per Energy Arrow per challenge per day: the key that makes each point collectible once. */
export const collectionKey = (challenge: Pick<DailyChallenge, 'id'>, arrowId: string) => `${challenge.id}/${arrowId}`;

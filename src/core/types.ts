/** Shared, framework-agnostic types for the puzzle logic. */

export type Direction = 'up' | 'down' | 'left' | 'right';

export interface Cell {
  readonly row: number;
  readonly col: number;
}

/**
 * An arrow is a chain of orthogonally adjacent cells ordered from tail to head.
 * When released, it travels in `direction`, its body following the head.
 */
export interface ArrowData {
  readonly id: string;
  readonly cells: readonly Cell[];
  readonly direction: Direction;
  /**
   * An Energy Arrow: a collectible variant used by Daily League challenges.
   * It moves, blocks, turns red and chains exactly like any other arrow; the
   * rules never read this flag. Only the league awards a point when one is removed.
   */
  readonly energy?: boolean;
  /**
   * The Core Arrow (Levels 301+): at most one per level. It moves, blocks and
   * turns red like any other arrow, but the moment it leaves the board (a tap
   * or a chain release) every arrow still on the board leaves with it and the
   * level is won. A streak bonus never takes it.
   */
  readonly core?: boolean;
  /**
   * Locks and keys (Levels 341+): the id of this arrow's key. While the key
   * arrow is on the board, this arrow can't leave, even with a clear way out:
   * a tap is blocked by the key (a life lost, the arrow turns red, as for any
   * blocked tap), and it still blocks other arrows. Once the key has left, it
   * plays like any other arrow (a red one is released by the chain rule).
   */
  readonly lockedBy?: string;
  /**
   * A bomb (Levels 361+): the moment it leaves the board, however it leaves,
   * every arrow touching its body side by side is destroyed too (a destroyed
   * bomb explodes in turn). Destroyed arrows count in `blastClears`.
   */
  readonly bomb?: boolean;
  /**
   * Armour (Levels 361+): the first tap with a clear way out only cracks the
   * armour (no move, no life lost); the next one sends the arrow off. A
   * blocked tap is a blocked tap as for any arrow, and a red armoured arrow
   * is released by the chain rule as usual (armour only stops taps).
   */
  readonly armored?: boolean;
  /**
   * Twins (Levels 401+): the id of this arrow's twin; both name each other.
   * Tapping either one sends both off together, so both need a clear way
   * out at that moment (each may fly through cells the other is leaving).
   * If either way is blocked, the tapped arrow is blocked (a life lost, it
   * turns red). A red twin is released by the chain rule, again together
   * with its twin. A bomb that destroys one destroys both. Twins are never
   * the core, locked, a key, a bomb or armoured.
   */
  readonly twin?: string;
}

/** How hard a level is meant to be, as shown to the player (level select, HUD). */
export type LevelTier = 'normal' | 'hard' | 'very hard';

export interface LevelData {
  readonly id: number;
  /**
   * Content version of this level. Bump it whenever the layout changes, so
   * saved records (such as best move counts) from an older layout are not
   * compared with the new one. Defaults to 1.
   */
  readonly revision?: number;
  /** Display name of a special level (e.g. Level 31, "THE IMPOSSIBLE GRID"). Most levels have none. */
  readonly name?: string;
  /**
   * A shaped board (Levels 32–40): the cells holding an arrow at the start
   * form a silhouette, and only those show the board's dots. Rules ignore it.
   */
  readonly outline?: boolean;
  /**
   * The level's place in the campaign rhythm (a few normal levels, then a
   * harder one, now and then a very hard one); normal when absent. Shown in
   * level select and the HUD; rules ignore it.
   */
  readonly tier?: Exclude<LevelTier, 'normal'>;
  /**
   * Lives at the start, when not STARTING_LIVES: `1` makes a one-life level
   * (Levels 101–200), where the first mistake ends the attempt unless the
   * player continues with a rewarded ad. Stars still range 1–3 (see GameState).
   */
  readonly lives?: number;
  readonly rows: number;
  readonly cols: number;
  readonly arrows: readonly ArrowData[];
  /**
   * Walls and mirrors (Levels 321+): fixed board pieces on cells no arrow
   * covers. They never move and never leave. Missing = none.
   */
  readonly fixtures?: readonly Fixture[];
}

/**
 * A mirror's slope, as drawn: `/` turns an arrow going right to up (and up
 * to right, left to down, down to left); `\` turns right to down (and down
 * to right, left to up, up to left).
 */
export type MirrorSlope = '/' | '\\';

/**
 * A fixed board piece.
 * - A wall stops every arrow: an arrow whose way out runs into one can never
 *   leave (level validation makes sure no arrow is left that way).
 * - A mirror turns a flying arrow by 90° (see MirrorSlope); its way out goes
 *   on from the mirror's cell, and its body follows the bend.
 */
export type Fixture =
  | { readonly kind: 'wall'; readonly cell: Cell }
  | { readonly kind: 'mirror'; readonly cell: Cell; readonly slope: MirrorSlope }
  /**
   * A portal (Levels 401+): portals come in pairs, each naming the other's
   * cell in `to`. An arrow flying into one comes out of the other, still
   * travelling the same way, and flies on from there.
   */
  | { readonly kind: 'portal'; readonly cell: Cell; readonly to: Cell };

/** The blocker id reported when an arrow's way out ends at a wall (or circles between mirrors forever). */
export const WALL_BLOCKER = '#wall';

/** Lives at the start of every level. */
export const STARTING_LIVES = 3;

/**
 * Streak bonus (see GameState): this many successful manual taps, all within
 * a rolling window of STREAK_WINDOW_MS and without a blocked tap between
 * them, earn one bonus...
 */
export const STREAK_TAPS = 5;
/** The rolling window the last STREAK_TAPS successful taps must fit in. */
export const STREAK_WINDOW_MS = 4000;
/** ...which clears exactly BONUS_CLEARS currently removable normal arrows (skipped if fewer are available)... */
export const BONUS_CLEARS = 2;
/** ...and after which this many further successful manual clears must happen before the next bonus. */
export const BONUS_COOLDOWN = 8;

/** One arrow leaving the board: the one the player tapped, or one released by a chain reaction. */
export interface Removal {
  readonly arrowId: string;
  /** Board cells the head passes through on its way out (may be empty). */
  readonly exitPath: readonly Cell[];
}

export type MoveResult =
  | {
      readonly kind: 'cleared';
      readonly arrowId: string;
      readonly exitPath: readonly Cell[];
      /**
       * The tapped arrow's twin, which leaves together with it (counted in
       * `autoClears`); null when it has none.
       */
      readonly twin: Removal | null;
      /**
       * Activated (red) arrows released automatically because of this move, in
       * the order they left. Already applied to the state; listed for animation.
       */
      readonly chain: readonly Removal[];
      /**
       * Normal arrows cleared by a streak bonus after this tap (exactly
       * BONUS_CLEARS), in the order they left; empty when no bonus fired.
       */
      readonly bonus: readonly Removal[];
      /** Activated arrows released because the bonus freed them (after `bonus`). */
      readonly bonusChain: readonly Removal[];
      /**
       * Every arrow still on the board when the Core Arrow left during this
       * move (after `chain` and `bonusChain`), in level-data order; they all
       * leave at once. Empty unless the core left.
       */
      readonly collapse: readonly Removal[];
      /**
       * Arrows destroyed by bombs during this move, in the order they went
       * (counted in `blastClears`). They don't fly: `exitPath` is empty.
       * Empty unless a bomb left.
       */
      readonly blast: readonly Removal[];
      /** True if this move (with its chain and bonus) emptied the board. */
      readonly won: boolean;
    }
  | {
      readonly kind: 'blocked';
      readonly arrowId: string;
      readonly blockerId: string;
      /** Free cells in front of the head before the blocker. */
      readonly freePath: readonly Cell[];
      /**
       * True the first time this arrow is tapped while blocked: it costs a life
       * and the arrow becomes activated (red). False for a repeat tap on an
       * arrow that is already red, which changes nothing.
       */
      readonly lifeLost: boolean;
      /** True if this tap used up the last life. */
      readonly failed: boolean;
    }
  /** The first tap on an armoured arrow with a clear way out: its armour cracks, nothing moves. */
  | { readonly kind: 'cracked'; readonly arrowId: string }
  | { readonly kind: 'ignored'; readonly reason: 'unknown-arrow' | 'level-over' };

export type LevelStatus = 'playing' | 'won' | 'failed';

/**
 * Counters for the current attempt.
 *
 * - `moves`: successful player taps (kept for compatibility; equals `directClears`).
 * - `directClears`: arrows the player removed by tapping them.
 * - `autoClears`: activated arrows released automatically by chain reactions,
 *   and twins that left together with the arrow tapped or released.
 * - `bonusClears`: normal arrows cleared automatically by streak bonuses.
 * - `coreClears`: arrows that left together with the Core Arrow (see ArrowData.core).
 * - `blastClears`: arrows destroyed by bombs (see ArrowData.bomb); not in `autoClears`.
 * - `streak`: successful manual taps in the rolling window ending at the
 *   last one (0..STREAK_TAPS; reset by a blocked tap, a bonus or a restart).
 * - `streakAt`: clock time of the streak's last tap (ms), or null.
 * - `bonusCooldown`: successful manual clears still needed before another
 *   bonus can fire (0 = ready; BONUS_COOLDOWN right after a bonus).
 * - `longestChain`: most red arrows released by a single move's chain reactions (bookkeeping only).
 * - `mistakes`: taps on a blocked arrow that cost a life (repeat taps on a red arrow don't count).
 * - `lives`: lives left (`STARTING_LIVES - mistakes`, never below 0).
 * - `remaining` / `total`: arrows still on the board / at the start.
 * - `activated`: red arrows currently on the board.
 */
export interface GameSnapshot {
  readonly levelId: number;
  readonly status: LevelStatus;
  readonly moves: number;
  readonly directClears: number;
  readonly autoClears: number;
  readonly bonusClears: number;
  readonly coreClears: number;
  readonly blastClears: number;
  readonly streak: number;
  readonly streakAt: number | null;
  readonly bonusCooldown: number;
  readonly longestChain: number;
  readonly mistakes: number;
  readonly lives: number;
  readonly remaining: number;
  readonly total: number;
  readonly activated: number;
  /** True once every arrow is gone (status 'won'). Kept for compatibility. */
  readonly won: boolean;
  /** Stars earned, 1..3, once won (lives left at the end); 0 otherwise. */
  readonly stars: number;
}

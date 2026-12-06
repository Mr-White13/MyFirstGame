import { Grid } from './Grid';
import { validateLevel } from './levelValidation';
import { headOf } from './Arrow';
import { checkExitPath, exitRay, traceExit, type ExitTrace } from './PathChecker';
import { routeTo } from './solver';
import {
  BONUS_CLEARS,
  BONUS_COOLDOWN,
  STARTING_LIVES,
  STREAK_TAPS,
  STREAK_WINDOW_MS,
  type ArrowData,
  type Cell,
  type Fixture,
  type GameSnapshot,
  type LevelData,
  type LevelStatus,
  type MoveResult,
  type Removal,
} from './types';

type Listener = (snapshot: GameSnapshot) => void;

/**
 * One thing the player did in an attempt, in order: a tap (with its clock
 * time, which the streak rule reads), an Extra Heart, or a Continue after
 * Game Over. Replaying them on a fresh board rebuilds the attempt exactly
 * (see GameState.replay), so an unfinished level can be saved and resumed.
 */
export type RunEvent =
  | { readonly kind: 'tap'; readonly arrowId: string; readonly at: number }
  | { readonly kind: 'life' }
  | { readonly kind: 'revive' };

export interface GameStateOptions {
  /**
   * Validate (and solve) the level on load. Simulations that create many
   * states for an already-validated level can switch this off.
   */
  readonly validate?: boolean;
  /**
   * Lives at the start, for every level this state plays (default: the
   * level's own `lives`, else STARTING_LIVES). Simulations use a large value
   * to count every mistake a strategy makes instead of stopping at 3.
   */
  readonly startingLives?: number;
  /** Milliseconds from a monotonic clock, for the streak timing (default performance.now). */
  readonly clock?: () => number;
}

/**
 * Authoritative state for the level being played. Knows nothing about
 * rendering: the scene asks it to attempt moves and animates the returned
 * result. Every rule, including chain reactions, is resolved here,
 * synchronously and deterministically, before any animation starts.
 *
 * Rules:
 * - Tapping an arrow with a clear exit removes it.
 * - Tapping a blocked arrow for the first time costs a life and activates it
 *   (it turns red). It stays on the board and keeps blocking others.
 *   Tapping it again while it is still blocked changes nothing.
 * - After every removal, any activated arrow whose exit is now clear is
 *   released automatically, one at a time in level-data order, repeating
 *   until no activated arrow can escape. These releases cost nothing and do
 *   not count as player moves.
 * - Streak bonus: when the last STREAK_TAPS successful manual taps all fall
 *   within a rolling STREAK_WINDOW_MS (no blocked tap between them) and the
 *   cooldown is over, a bonus fires after the tap that completes them (and
 *   its red chain): the first BONUS_CLEARS normal arrows, in level-data
 *   order, that can escape right now leave automatically, then any red arrows
 *   this freed are released by the usual chain rule. It never takes a blocked
 *   arrow or the last arrow on the board; with fewer than BONUS_CLEARS
 *   removable arrows it is skipped (the streak stays, so a later tap may
 *   still earn it). After a bonus the streak starts from zero and
 *   BONUS_COOLDOWN further successful manual clears are needed before the
 *   next one can fire. Only the player's own successful taps count: chain
 *   and bonus clears never do. A blocked tap (even on an arrow that is
 *   already red) resets the streak; a restart, a new level or running out of
 *   lives resets the streak and the cooldown. Bonus clears cost nothing and
 *   are not player moves. No randomness: the same taps at the same times
 *   always give the same result.
 * - Core Arrow (ArrowData.core, at most one per level): when it leaves the
 *   board, by a tap or a chain release, every arrow still on the board
 *   leaves with it (after the move's chain and bonus), so the board is empty
 *   and the level is won. A streak bonus never takes the core, and none
 *   fires on the move the core leaves. These clears cost nothing and are not
 *   player moves.
 * - Bombs (ArrowData.bomb): whenever a bomb leaves the board, every arrow
 *   touching its body side by side is destroyed (bombs among them explode in
 *   turn), counted in `blastClears` and listed in the move's `blast`.
 * - Armour (ArrowData.armored): the first tap on an armoured arrow with a
 *   clear way out only cracks the armour (result `cracked`; no life lost, the
 *   streak untouched); the next tap clears it. Chain releases and blasts
 *   ignore armour; the streak bonus never takes an uncracked armoured arrow.
 * - Twins (ArrowData.twin): tapping either sends both off together; both
 *   ways out must be clear (see checkExitPath), else the tapped one is
 *   blocked. A red twin is released by the chain rule with its twin. The
 *   twin's departure counts in `autoClears`; the streak bonus never takes a
 *   twin, and a bomb that destroys one destroys both.
 * - Portals (Fixture 'portal'): an arrow's way out continues from the
 *   paired portal, in the same direction (see traceExit).
 * - The level is won when the board is empty and lost when lives reach 0.
 * - Continue (a rewarded ad on Game Over): revive() makes a lost level
 *   playable again with one life. restoreLife() gives back one lost life
 *   while playing, never above the starting lives. Neither undoes a
 *   mistake: stars still count mistakes (see snapshot()).
 */
export class GameState {
  private level: LevelData;
  private grid: Grid;
  private readonly arrows = new Map<string, ArrowData>();
  /** Ids of activated (red) arrows still on the board. */
  private readonly activated = new Set<string>();
  /** Position of each arrow in the level data: the deterministic chain order. */
  private order = new Map<string, number>();
  private readonly listeners = new Set<Listener>();
  private readonly removeListeners = new Set<(arrow: ArrowData, auto: boolean) => void>();
  private readonly validate: boolean;
  /** Lives at the start of the current level (the option, else the level's `lives`, else STARTING_LIVES). */
  private startingLives: number;
  private readonly livesOverride: number | undefined;
  private status: LevelStatus = 'playing';
  private directClears = 0;
  private autoClears = 0;
  private bonusClears = 0;
  private coreClears = 0;
  private blastClears = 0;
  /** Armoured arrows whose armour has cracked. */
  private readonly cracked = new Set<string>();
  /** Arrows destroyed by bombs during the current move. */
  private blasts: Removal[] = [];
  /** Off while the core's collapse empties the board: no bomb goes off then. */
  private explosions = true;
  /** Clock times of the recent successful manual taps (at most STREAK_TAPS, oldest first). */
  private tapTimes: number[] = [];
  /** Successful manual clears still needed before another bonus can fire. */
  private cooldown = 0;
  private readonly clock: () => number;
  private longestChain = 0;
  private mistakes = 0;
  /** Lives given back by Extra Heart in this attempt. */
  private restored = 0;
  /** Everything the player did in this attempt, in order (see RunEvent). */
  private log: RunEvent[] = [];
  /** True while replay() rebuilds an attempt: no listeners are told about each step. */
  private replaying = false;

  constructor(level: LevelData, options: GameStateOptions = {}) {
    this.validate = options.validate ?? true;
    this.livesOverride = options.startingLives;
    this.startingLives = this.livesFor(level);
    this.clock = options.clock ?? (() => performance.now());
    if (this.validate) validateLevel(level);
    this.level = level;
    this.grid = new Grid(level.rows, level.cols, level.fixtures);
    this.reset();
  }

  /** Switches to another level (validated first) and starts it fresh. */
  load(level: LevelData): void {
    if (this.validate) validateLevel(level);
    this.level = level;
    this.startingLives = this.livesFor(level);
    this.grid = new Grid(level.rows, level.cols, level.fixtures);
    this.reset();
  }

  private livesFor(level: LevelData): number {
    return this.livesOverride ?? level.lives ?? STARTING_LIVES;
  }

  get levelId(): number {
    return this.level.id;
  }

  get rows(): number {
    return this.level.rows;
  }

  get cols(): number {
    return this.level.cols;
  }

  get isWon(): boolean {
    return this.status === 'won';
  }

  get isFailed(): boolean {
    return this.status === 'failed';
  }

  /** True while moves are still accepted. */
  get isPlaying(): boolean {
    return this.status === 'playing';
  }

  get lives(): number {
    return Math.max(0, this.startingLives - this.mistakes + this.restored);
  }

  /** The most lives a player can have: the starting lives. */
  get maxLives(): number {
    return this.startingLives;
  }

  /**
   * Arrows that can escape right now, in level-data order: tapping any of
   * them clears it without losing a life. Uses the same exit check as a tap,
   * on the current board. Red arrows are never in it: one that could escape
   * would already have been released by the chain rule.
   */
  escapableArrows(): ArrowData[] {
    if (this.status !== 'playing') return [];
    return this.getArrows().filter((a) => !this.activated.has(a.id) && checkExitPath(this.grid, a).clear);
  }

  /** The first arrow in the way of `arrowId`'s exit, or null if it is free (or not on the board). */
  blockerOf(arrowId: string): string | null {
    const arrow = this.arrows.get(arrowId);
    return arrow ? (checkExitPath(this.grid, arrow).blockerId ?? null) : null;
  }

  /**
   * Gives back one lost life (Extra Heart). Only while the level is being
   * played and a life is missing; returns false and changes nothing otherwise.
   * The mistake still counts (stars, statistics), and the streak is untouched.
   */
  restoreLife(): boolean {
    if (this.status !== 'playing' || this.lives >= this.startingLives) return false;
    this.restored++;
    this.log.push({ kind: 'life' });
    this.emit();
    return true;
  }

  /**
   * Continue after Game Over (a rewarded ad, see App.continueWithAd): the
   * lost level is playing again with one life, the board exactly as it was
   * (red arrows stay red). The mistakes still count, so stars are as earned.
   * Returns false and changes nothing unless the level was lost.
   */
  revive(): boolean {
    if (this.status !== 'failed') return false;
    this.status = 'playing';
    this.restored++;
    this.log.push({ kind: 'revive' });
    this.emit();
    return true;
  }

  /** Arrows still on the board, in level-data order. */
  getArrows(): ArrowData[] {
    return [...this.arrows.values()];
  }

  /** True while the arrow is on the board (not yet removed by the rules). */
  has(arrowId: string): boolean {
    return this.arrows.has(arrowId);
  }

  isActivated(arrowId: string): boolean {
    return this.activated.has(arrowId);
  }

  arrowIdAt(row: number, col: number): string | undefined {
    return this.grid.occupantAt({ row, col });
  }

  /** Back to the start of the level: full lives, no red arrows, all counters zero. */
  reset(): void {
    this.grid.clear();
    this.arrows.clear();
    this.activated.clear();
    this.order = new Map(this.level.arrows.map((a, i) => [a.id, i]));
    for (const arrow of this.level.arrows) {
      this.grid.place(arrow);
      this.arrows.set(arrow.id, arrow);
    }
    this.status = this.arrows.size === 0 ? 'won' : 'playing';
    this.directClears = 0;
    this.autoClears = 0;
    this.bonusClears = 0;
    this.coreClears = 0;
    this.blastClears = 0;
    this.cracked.clear();
    this.blasts = [];
    this.tapTimes = [];
    this.cooldown = 0;
    this.longestChain = 0;
    this.mistakes = 0;
    this.restored = 0;
    this.log = [];
    this.emit();
  }

  /** What the player has done in this attempt so far, in order. */
  get history(): readonly RunEvent[] {
    return this.log;
  }

  /**
   * Rebuilds an attempt from its history on a fresh board (resuming a saved
   * level): every tap at its original clock time, every Extra Heart and
   * Continue in order, so the board, lives, mistakes and counters come back
   * exactly as they were. Steps that no longer apply are skipped. Listeners
   * hear only the final state; the streak starts fresh, because the old tap
   * times belong to another session's clock. Returns true if the level is
   * still being played afterwards.
   */
  replay(events: readonly RunEvent[]): boolean {
    this.replaying = true;
    try {
      this.reset();
      for (const event of events) {
        if (event.kind === 'tap') this.tryMove(event.arrowId, event.at);
        else if (event.kind === 'life') this.restoreLife();
        else this.revive();
      }
    } finally {
      this.replaying = false;
    }
    this.resetStreak();
    this.emit();
    return this.status === 'playing';
  }

  /** Handles a player tap on an arrow at clock time `at`. See the class comment for the rules. */
  tryMove(arrowId: string, at: number = this.clock()): MoveResult {
    if (this.status !== 'playing') return { kind: 'ignored', reason: 'level-over' };
    const arrow = this.arrows.get(arrowId);
    if (!arrow) return { kind: 'ignored', reason: 'unknown-arrow' };
    this.log.push({ kind: 'tap', arrowId, at });

    const check = checkExitPath(this.grid, arrow);
    if (!check.clear) {
      const blocked = { kind: 'blocked' as const, arrowId, blockerId: check.blockerId!, freePath: check.path };
      const hadStreak = this.tapTimes.length > 0;
      this.resetStreak(); // any blocked tap breaks the streak
      if (this.activated.has(arrowId)) {
        if (hadStreak) this.emit();
        return { ...blocked, lifeLost: false, failed: false };
      }
      this.activated.add(arrowId);
      this.mistakes++;
      if (this.lives === 0) this.cooldown = 0; // the attempt is over: nothing carries on
      if (this.lives === 0) this.status = 'failed';
      this.emit();
      return { ...blocked, lifeLost: true, failed: this.status === 'failed' };
    }

    if (arrow.armored && !this.cracked.has(arrowId)) {
      this.cracked.add(arrowId);
      this.emit();
      return { kind: 'cracked', arrowId };
    }

    this.blasts = [];
    this.remove(arrow);
    if (!this.replaying) this.removeListeners.forEach((l) => l(arrow, false));
    this.directClears++;
    const twin = this.removeTwin(arrow, check.twinPath);
    if (twin) this.autoClears++;
    // Rolling window: keep the taps of the last STREAK_WINDOW_MS, at most STREAK_TAPS of them.
    this.tapTimes = this.tapTimes.filter((t) => at - t <= STREAK_WINDOW_MS);
    this.tapTimes.push(at);
    if (this.tapTimes.length > STREAK_TAPS) this.tapTimes.shift();
    if (this.cooldown > 0) this.cooldown--;
    const chain = this.resolveChain();
    let bonus: Removal[] = [];
    if (this.tapTimes.length >= STREAK_TAPS && this.cooldown === 0 && !this.coreLeft()) {
      bonus = this.resolveBonus();
      if (bonus.length > 0) {
        this.resetStreak(); // the next bonus needs a new streak...
        this.cooldown = BONUS_COOLDOWN; // ...and BONUS_COOLDOWN more clears of the player's own
      }
    }
    const bonusChain = bonus.length > 0 || this.blasts.length > 0 ? this.resolveChain() : [];
    const blast = this.blasts;
    this.blasts = [];
    this.autoClears += chain.length + bonusChain.length;
    this.blastClears += blast.length;
    this.bonusClears += bonus.length;
    this.longestChain = Math.max(this.longestChain, chain.length + bonusChain.length);
    const collapse = this.coreLeft() ? this.resolveCollapse() : [];
    this.coreClears += collapse.length;
    if (this.arrows.size === 0) this.status = 'won';
    this.emit();
    return { kind: 'cleared', arrowId, exitPath: check.path, twin, chain, bonus, bonusChain, collapse, blast, won: this.status === 'won' };
  }

  snapshot(): GameSnapshot {
    const won = this.status === 'won';
    return {
      levelId: this.level.id,
      status: this.status,
      moves: this.directClears,
      directClears: this.directClears,
      autoClears: this.autoClears,
      bonusClears: this.bonusClears,
      coreClears: this.coreClears,
      blastClears: this.blastClears,
      streak: this.tapTimes.length,
      streakAt: this.tapTimes.at(-1) ?? null,
      bonusCooldown: this.cooldown,
      longestChain: this.longestChain,
      mistakes: this.mistakes,
      lives: this.lives,
      remaining: this.arrows.size,
      total: this.level.arrows.length,
      activated: this.activated.size,
      won,
      // Stars count mistakes, not lives: a life given back by Extra Heart lets the
      // player finish but never raises the rating. Without one, this equals lives.
      // A one-life level rates like a normal one: no mistake is 3 stars, and a
      // mistake (then Continue) costs one star, so it is out of STARTING_LIVES.
      stars: won ? Math.max(1, Math.max(this.startingLives, STARTING_LIVES) - this.mistakes) : 0,
    };
  }

  /**
   * Calls `listener` for every arrow the rules remove, at the moment it is
   * removed (before any animation): the tapped arrow first (`auto` false), then
   * each chain release (`auto` true). Used for collectibles; rules ignore it.
   */
  onRemove(listener: (arrow: ArrowData, auto: boolean) => void): () => void {
    this.removeListeners.add(listener);
    return () => this.removeListeners.delete(listener);
  }

  /** Subscribes to state changes; the listener is called immediately. Returns an unsubscribe function. */
  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.snapshot());
    return () => this.listeners.delete(listener);
  }

  private remove(arrow: ArrowData): void {
    this.grid.remove(arrow);
    this.arrows.delete(arrow.id);
    this.activated.delete(arrow.id);
    if (arrow.bomb && this.explosions) this.explode(arrow);
  }

  /**
   * A bomb has left: every arrow with a cell next to one of its cells is
   * destroyed, in level-data order (a bomb among them explodes in turn,
   * through remove). Each is recorded in this move's blasts.
   */
  private explode(bomb: ArrowData): void {
    const hit = new Set<string>();
    for (const c of bomb.cells) {
      for (const n of [
        { row: c.row - 1, col: c.col },
        { row: c.row + 1, col: c.col },
        { row: c.row, col: c.col - 1 },
        { row: c.row, col: c.col + 1 },
      ]) {
        const id = this.grid.occupantAt(n);
        if (id !== undefined) hit.add(id);
      }
    }
    for (const id of [...hit].sort((a, b) => this.order.get(a)! - this.order.get(b)!)) {
      const victim = this.arrows.get(id);
      if (!victim) continue; // an earlier blast in this chain already took it
      this.blasts.push({ arrowId: id, exitPath: [] });
      this.remove(victim);
      if (!this.replaying) this.removeListeners.forEach((l) => l(victim, true));
      // A twin never stays behind alone: it goes with the one destroyed.
      const twin = victim.twin === undefined ? undefined : this.arrows.get(victim.twin);
      if (twin) {
        this.blasts.push({ arrowId: twin.id, exitPath: [] });
        this.remove(twin);
        if (!this.replaying) this.removeListeners.forEach((l) => l(twin, true));
      }
    }
  }

  /**
   * An arrow has just left: its twin, if still on the board, leaves with it
   * along `path` (its way out, cleared together with the first). Returns its
   * removal, or null when it has none.
   */
  private removeTwin(arrow: ArrowData, path: readonly Cell[] | undefined): Removal | null {
    const twin = arrow.twin === undefined ? undefined : this.arrows.get(arrow.twin);
    if (!twin) return null;
    this.remove(twin);
    if (!this.replaying) this.removeListeners.forEach((l) => l(twin, true));
    return { arrowId: twin.id, exitPath: path ?? [] };
  }

  /** True once an armoured arrow's armour has cracked (it then leaves on the next tap). */
  isCracked(arrowId: string): boolean {
    return this.cracked.has(arrowId);
  }

  /**
   * Releases activated arrows that can now escape, one at a time: always the
   * first escapable one in level-data order, then re-checks, because each
   * release may free another. A plain loop (no recursion) keeps it simple to
   * reason about; it ends because every iteration removes an arrow.
   */
  private resolveChain(): Removal[] {
    const chain: Removal[] = [];
    for (;;) {
      const candidates = [...this.activated]
        .map((id) => this.arrows.get(id)!)
        .sort((a, b) => this.order.get(a.id)! - this.order.get(b.id)!);
      let released: Removal | null = null;
      for (const arrow of candidates) {
        const check = checkExitPath(this.grid, arrow);
        if (check.clear) {
          this.remove(arrow);
          if (!this.replaying) this.removeListeners.forEach((l) => l(arrow, true));
          released = { arrowId: arrow.id, exitPath: check.path };
          chain.push(released);
          // Its twin leaves with it, listed right after it.
          const twin = this.removeTwin(arrow, check.twinPath);
          if (twin) chain.push(twin);
          break;
        }
      }
      if (!released) return chain;
    }
  }

  /**
   * The streak bonus: the first BONUS_CLEARS normal arrows, in level-data
   * order, that can escape right now. Skipped (empty) when fewer are
   * available, keeping one arrow on the board for the player. Removing an
   * arrow only frees cells, so each one is still removable when its turn comes.
   */
  private resolveBonus(): Removal[] {
    const removable = this.level.arrows.filter(
      (a) => !a.core && a.twin === undefined && !(a.armored && !this.cracked.has(a.id)) && this.arrows.has(a.id) && !this.activated.has(a.id) && checkExitPath(this.grid, a).clear,
    );
    if (removable.length < BONUS_CLEARS || this.arrows.size - 1 < BONUS_CLEARS) return [];
    return removable.slice(0, BONUS_CLEARS).flatMap((arrow) => {
      if (!this.arrows.has(arrow.id)) return []; // a bomb in this bonus already destroyed it
      const check = checkExitPath(this.grid, arrow);
      this.remove(arrow);
      if (!this.replaying) this.removeListeners.forEach((l) => l(arrow, true));
      return [{ arrowId: arrow.id, exitPath: check.path }];
    });
  }

  /** True once the level's Core Arrow has left the board (false on a level without one). */
  private coreLeft(): boolean {
    const core = this.level.arrows.find((a) => a.core);
    return core !== undefined && !this.arrows.has(core.id);
  }

  /**
   * The core has left: every arrow still on the board leaves too, in
   * level-data order, along its exit line (they go together, so nothing
   * blocks them). Empties the board.
   */
  private resolveCollapse(): Removal[] {
    this.explosions = false;
    try {
      return this.getArrows().map((arrow) => {
        this.remove(arrow);
        if (!this.replaying) this.removeListeners.forEach((l) => l(arrow, true));
        return { arrowId: arrow.id, exitPath: exitRay(headOf(arrow), arrow.direction, this.level.rows, this.level.cols, (c) => this.grid.fixtureAt(c)) };
      });
    } finally {
      this.explosions = true;
    }
  }

  /**
   * The Core Arrow's route on the current board: the ids of every arrow that
   * still has to leave before the core can (everything on its exit line, then
   * everything on their exit lines, and so on), in level-data order. Empty
   * when the core is free now, or when the level has no core (or it is gone).
   * Arrows only leave the board, so each of them is necessary and together
   * they are enough: the core can be reached in exactly this many clears
   * (fewer taps when a bomb clears some of them).
   */
  coreRoute(): string[] {
    const core = this.level.arrows.find((a) => a.core);
    if (!core || !this.arrows.has(core.id)) return [];
    return routeTo(core, this.grid, (id) => this.arrows.get(id)!, this.order);
  }

  /**
   * An arrow's way out on this board, ignoring other arrows: where mirrors
   * turn it and the direction it finally leaves in (see traceExit). Drawing
   * only; the rules check the way out with checkExitPath.
   */
  exitTrace(arrow: ArrowData): ExitTrace {
    return traceExit(headOf(arrow), arrow.direction, this.level.rows, this.level.cols, (c) => this.grid.fixtureAt(c));
  }

  /**
   * The level's keys (ids of arrows that lock another), each with its pair
   * number in the order the locked arrows appear in the level data, so a key
   * and its padlocks share a colour for the whole attempt. Drawing only.
   */
  lockPairs(): ReadonlyMap<string, number> {
    const pairs = new Map<string, number>();
    for (const a of this.level.arrows) if (a.lockedBy !== undefined && !pairs.has(a.lockedBy)) pairs.set(a.lockedBy, pairs.size);
    return pairs;
  }

  /**
   * The level's twins, each with its pair number in level-data order, so
   * both of a pair share a colour for the whole attempt. Drawing only.
   */
  twinPairs(): ReadonlyMap<string, number> {
    const pairs = new Map<string, number>();
    let next = 0;
    for (const a of this.level.arrows) {
      if (a.twin === undefined || pairs.has(a.id)) continue;
      pairs.set(a.id, next).set(a.twin, next);
      next++;
    }
    return pairs;
  }

  /** The wall or mirror on a cell, if any. */
  fixtureAt(row: number, col: number): Fixture | undefined {
    return this.grid.fixtureAt({ row, col });
  }

  /** The level's walls and mirrors (none on most levels). */
  get fixtures(): readonly Fixture[] {
    return this.level.fixtures ?? [];
  }

  /** The Core Arrow's id while it is on the board, else null. */
  get coreId(): string | null {
    const core = this.level.arrows.find((a) => a.core);
    return core && this.arrows.has(core.id) ? core.id : null;
  }

  private resetStreak(): void {
    this.tapTimes = [];
  }

  private emit(): void {
    if (this.replaying) return;
    const snapshot = this.snapshot();
    this.listeners.forEach((l) => l(snapshot));
  }
}

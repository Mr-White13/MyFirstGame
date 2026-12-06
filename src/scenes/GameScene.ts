import Phaser from 'phaser';
import type { GameState, RunEvent } from '../core/GameState';
import { ArrowView } from '../render/ArrowView';
import { GestureTracker, type GestureEvent } from '../render/gestures';
import { chooseArrow, hitOptions } from '../render/hitTest';
import { iceHoldProgress } from '../core/iceHold';
import { BoardViewport, maxZoomFor } from '../render/viewport';
import { BoardRenderer } from '../render/BoardRenderer';
import { FxLayer } from '../render/FxLayer';
import { StaticArrowLayer } from '../render/StaticArrowLayer';
import { cellAtPoint, computeBoardLayout, gridBounds, sameLayout, type BoardLayout, type Rect } from '../render/layout';
import { reducedMotion } from '../render/motion';
import { powerUpWave, WAVE_SPREAD_MS, WAVE_START_MS } from '../render/powerUpWave';
import { arrowColor, palette } from '../render/theme';
import type { LevelData, MoveResult } from '../core/types';
import type { FeedbackEvent } from '../app/Feedback';
import { MoveSequencer, StepOwners, type SequenceStep } from './MoveSequencer';

export interface GameSceneOptions {
  /**
   * The DOM element that reserves the board's place in the page layout. The
   * canvas covers the whole game screen; the board is fitted into this slot.
   */
  boardSlot: HTMLElement;
  /**
   * The board's whole part of the screen (client CSS pixels), which a zoomed
   * board may fill (see BoardViewport). Defaults to the slot itself.
   */
  boardArea?: () => { left: number; top: number; width: number; height: number };
  /**
   * Called exactly once per play-through, the moment the last arrow leaves the
   * grid. Use it for anything that must not be lost (saving progress).
   */
  onLevelSolved: () => void;
  /** Called once the board's win effect has had a moment to play: time to show the summary. */
  onCelebrationEnd: () => void;
  /**
   * Called exactly once per play-through, the moment the failure sequence
   * starts (after the losing tap's feedback): stop timing, record the attempt.
   */
  onLevelLost: () => void;
  /** Called once, after the last life is lost and its feedback has played: time to show Game Over. */
  onLevelFailed: () => void;
  /** Sound and haptic cues for what the player sees: releases, collisions, chain reactions. */
  onFeedback?: (event: FeedbackEvent) => void;
  /** The view changed: `zoomed` (show a reset control) and whether this board can zoom at all. */
  /** `zoomed`: zoomed in or moved (not the fitted view), so the reset-view button shows. */
  onViewChange?: (zoomed: boolean, zoomable: boolean) => void;
}

/** Sliding a held finger this far (in cells, or 1.6× the tap tolerance) from the arrow cancels the tap. */
const CANCEL_DISTANCE = 0.8;
/** A press turns into a pan after this much movement (CSS pixels), when zoomed. */
const PAN_THRESHOLD_CSS = 10;
/** Mouse-wheel zoom per notch (desktop). */
const WHEEL_STEP = 1.15;
/** Pause between the board's win effect starting and the dialog appearing. */
const WIN_DIALOG_DELAY = 600;
/** Pause between the failure effect starting and the Game Over dialog. */
const FAIL_DIALOG_DELAY = 550;
/** Streak-bonus arrows start leaving this far apart, all flying at once. */
/** From a bomb starting to leave to the arrows around it shattering. */
const BLAST_DELAY_MS = 60;
const BONUS_STAGGER_MS = 90;
/** When the Core Arrow pulses after its level starts (ms). */
const CORE_PULSE_MS = [550, 950] as const;
/** The Core Arrow's collapse: every remaining arrow leaves within about this long, however many there are. */
const COLLAPSE_SPREAD_MS = 900;
/** ...and at most this far apart, so a few arrows still read as a quick burst. */
const COLLAPSE_STAGGER_MS = 45;
/** The arrows' intro is spread over at most this long, whatever their number. */
const INTRO_SPREAD_MS = 280;
/** While a Hint waits to be tapped, a ring marks its arrow's tip this often. */
const HINT_RING_MS = 1400;
/** How long a zoomed view takes to glide to a hinted arrow that was off screen. */
const HINT_PAN_MS = 380;
/** How long a zoomed view takes to glide back to the whole board when the level is won. */
const WIN_ZOOM_OUT_MS = 420;
/** Gap a zoomed view may leave between the board's edge and the screen's (CSS pixels). */
const ZOOM_EDGE_CSS = 28;
/**
 * Share of the screen a zoomed view may scroll past the board's edges: at 0.5
 * a board edge can be dragged to the middle of the screen, so edge arrows can
 * be tapped comfortably instead of right at the screen border.
 */
const ZOOM_OVERSCROLL = 0.5;

/**
 * Glue between input, game logic and rendering. All rules live in GameState;
 * this scene only translates taps into moves and results into animations.
 *
 * Interaction model:
 * - Pointer down highlights an arrow; pointer up on the same arrow releases it.
 * - Every tap goes to GameState the moment it is released, in tap order, and
 *   is resolved at once (including any chain reaction and streak bonus).
 *   Its animations then play as one sequence (see MoveSequencer), alongside
 *   any still playing: rapid taps are never dropped because an earlier arrow
 *   is still leaving.
 * - Only arrows still on the board (by the rules) can be picked, so a tap
 *   can't land on an arrow that has already left but is still animating or
 *   waiting for its chain step: no duplicate moves, no stale taps.
 * - Each arrow plays one step at a time: a new step on an arrow first settles
 *   the one it interrupts, so every sequence always finishes.
 * - Each exit step hands over when the leaving arrow's tail crosses the grid
 *   edge, so the next chain release follows promptly.
 * - Win and Game Over are triggered only once every sequence has finished.
 * - Restart, level change and resize cancel all sequences (and any press);
 *   the board is then re-synced from GameState, which is always the source of truth.
 *
 * Zoom (large boards only): pinch with two fingers or use the mouse wheel;
 * drag one finger to pan while zoomed. Two-finger gestures and pans never
 * press or release an arrow (see render/gestures.ts). Restart keeps the
 * current view; a new level, a resize or leaving the level fits the board again.
 */
export class GameScene extends Phaser.Scene {
  private board!: BoardRenderer;
  private fx!: FxLayer;
  private arrowLayer!: Phaser.GameObjects.Container;
  /** Resting arrows drawn from one cached texture (see StaticArrowLayer). */
  private staticLayer!: StaticArrowLayer;
  private layout!: BoardLayout;
  private readonly views = new Map<string, ArrowView>();
  /** Arrows already removed from the logic but still animating out. */
  private readonly leaving = new Set<ArrowView>();
  private readonly sequencer = new MoveSequencer();
  /** One step per arrow at a time: a newer step on the same arrow settles the one it interrupts. */
  private readonly owners = new StepOwners<ArrowView>();
  private pressed?: ArrowView;
  /** Hold to break the ice: an armoured arrow (armour whole) being held, since `start` (scene time). */
  private hold: { view: ArrowView; start: number; step: number } | null = null;
  /** Set once the win or Game Over sequence has started; no more input after that. */
  private ended = false;
  private endTimer?: Phaser.Time.TimerEvent;
  /** Set when a very hard level is opened: its arrows play the power-up wave instead of the usual intro (not on restart). */
  private powerUpNext = false;
  private waveTimer?: Phaser.Time.TimerEvent;
  /** The arrow a Hint points at, until it leaves (or the level restarts or ends). */
  private hinted: string | null = null;
  /** Ends the Reveal highlight; set while it is showing. */
  private revealTimer?: Phaser.Time.TimerEvent;
  /** Repeats the ring at the hinted arrow's tip while the hint waits. */
  private hintRingTimer?: Phaser.Time.TimerEvent;
  /** Glides a zoomed view to a hinted arrow that was off screen. */
  private panTween?: Phaser.Tweens.Tween;
  private readonly viewport = new BoardViewport();
  /** A shaped level's cells ("row,col"): only they show board dots. Null for rectangular boards. */
  private outline: ReadonlySet<string> | null = null;
  private readonly gestures = new GestureTracker(PAN_THRESHOLD_CSS * Math.min(window.devicePixelRatio || 1, 3), () => this.viewport.canPan);

  constructor(
    private readonly state: GameState,
    private readonly options: GameSceneOptions,
  ) {
    super('game');
  }

  create(): void {
    this.layout = this.computeLayout();
    this.board = new BoardRenderer(this);
    this.board.setOutline(this.outline);
    this.board.setFixtures(this.state.fixtures);
    this.board.setLayout(this.layout);
    this.arrowLayer = this.add.container(0, 0).setDepth(1);
    this.staticLayer = new StaticArrowLayer(this, this.arrowLayer);
    this.staticLayer.setLayout(this.layout);
    this.fx = new FxLayer(this, 3);
    this.board.playEntrance();
    this.buildArrows();

    this.configureView();

    this.input.on(Phaser.Input.Events.POINTER_DOWN, (p: Phaser.Input.Pointer) => this.handleGestures(this.gestures.down(p.id, p.x, p.y)));
    this.input.on(Phaser.Input.Events.POINTER_MOVE, (p: Phaser.Input.Pointer) => this.handleGestures(this.gestures.move(p.id, p.x, p.y)));
    this.input.on(Phaser.Input.Events.POINTER_UP, (p: Phaser.Input.Pointer) => this.handleGestures(this.gestures.up(p.id, p.x, p.y)));
    this.input.on(Phaser.Input.Events.POINTER_UP_OUTSIDE, (p: Phaser.Input.Pointer) => this.handleGestures(this.gestures.up(p.id, p.x, p.y)));
    this.input.on(Phaser.Input.Events.GAME_OUT, () => this.cancelGestures());
    this.input.on(Phaser.Input.Events.POINTER_WHEEL, (p: Phaser.Input.Pointer, _over: unknown, _dx: number, dy: number) => {
      if (dy === 0 || !this.viewport.zoomable) return;
      this.stopPan();
      this.viewport.zoomAt({ x: p.x, y: p.y }, this.viewport.zoom * Math.pow(WHEEL_STEP, -Math.sign(dy)));
      this.applyView();
    });
    this.scale.on(Phaser.Scale.Events.RESIZE, this.handleResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off(Phaser.Scale.Events.RESIZE, this.handleResize, this);
    });
  }

  update(time: number, delta: number): void {
    this.stepHold(time);
    this.fx.update(delta);
    this.staticLayer.update(this.views, time);
  }

  /**
   * Re-fits the board to its slot. Called when the page layout around the
   * board changes; does nothing if the board would end up in the same place.
   */
  relayout(): void {
    if (!this.board) return;
    const next = this.computeLayout();
    if (sameLayout(this.layout, next)) return;
    this.applyLayout(next);
  }

  /**
   * Redraws the board and every arrow in the active theme. Nothing is rebuilt:
   * arrows, animations, input and game state carry on untouched.
   */
  refreshTheme(): void {
    if (!this.board) return;
    this.board.refreshTheme();
    this.views.forEach((v) => v.refreshTheme());
    this.leaving.forEach((v) => v.refreshTheme());
  }

  /** Restarts the current level. Safe to call at any time, including mid-animation. Keeps the current zoom. */
  restartLevel(): void {
    this.state.reset();
    this.rebuild(true);
  }

  /** Switches to another level, replacing every arrow and resizing the board for its grid. The view is fitted. */
  loadLevel(level: LevelData): void {
    this.state.load(level);
    this.powerUpNext = level.tier === 'very hard';
    this.outline = level.outline ? new Set(level.arrows.flatMap((a) => a.cells.map((c) => `${c.row},${c.col}`))) : null;
    this.board?.setOutline(this.outline);
    this.board?.setFixtures(level.fixtures ?? []);
    this.rebuild(false);
  }

  /**
   * Opens a level where the player left it: the saved steps are replayed on a
   * fresh board (see GameState.replay) and only the arrows still there are
   * drawn, red ones red. Returns false if the steps don't leave a level in
   * progress (the board then shows the replayed state; start it fresh instead).
   */
  resumeLevel(level: LevelData, events: readonly RunEvent[]): boolean {
    this.state.load(level);
    const playing = this.state.replay(events);
    this.powerUpNext = false; // a resumed level just fades its arrows back in
    this.outline = level.outline ? new Set(level.arrows.flatMap((a) => a.cells.map((c) => `${c.row},${c.col}`))) : null;
    this.board?.setOutline(this.outline);
    this.board?.setFixtures(level.fixtures ?? []);
    this.rebuild(false);
    return playing;
  }

  /** Back to the fitted view (the Reset zoom control, and leaving a level). */
  resetView(): void {
    this.cancelGestures();
    if (!this.board) return;
    this.stopPan();
    this.viewport.reset();
    this.applyView();
  }

  // ---------------------------------------------------------------- boosters

  /** True while a Hint is pointing at an arrow still on the board. */
  get hintShowing(): boolean {
    return this.hinted !== null && this.state.has(this.hinted);
  }

  get revealShowing(): boolean {
    return this.revealTimer !== undefined;
  }

  /**
   * Hint: makes one arrow glow until it is tapped. Only the look changes:
   * the board, lives and timer are untouched. Returns false (nothing shown)
   * if the arrow is not on the board.
   */
  showHint(arrowId: string): boolean {
    const view = this.views.get(arrowId);
    if (!view || this.ended) return false;
    if (this.hinted && this.hinted !== arrowId) this.views.get(this.hinted)?.setAssist(this.revealShowing ? 'dim' : 'none');
    this.hinted = arrowId;
    view.setAssist('hint');
    view.pulseRing();
    this.bringIntoView(view.tip);
    this.hintRingTimer?.remove();
    this.hintRingTimer = this.time.addEvent({
      delay: HINT_RING_MS,
      loop: true,
      callback: () => {
        const hinted = this.hinted ? this.views.get(this.hinted) : undefined;
        if (hinted) hinted.pulseRing();
        else this.stopHintRing(); // tapped (or the level moved on): the hint is used up
      },
    });
    return true;
  }

  /**
   * Zoomed in and the point is off screen (or at the very edge): glides the
   * view so it is centred, keeping the zoom. Instant with reduced motion; any
   * touch on the board cancels the glide, so it never fights the player.
   */
  private bringIntoView(p: { x: number; y: number }): void {
    if (!this.viewport.moved || this.viewport.isVisible(p, this.layout.cellSize)) return;
    const from = this.viewport.scroll;
    const to = this.viewport.scrollToCenter(p);
    this.panTween?.remove();
    if (reducedMotion()) {
      this.viewport.scrollTo(to.x, to.y);
      this.applyView();
      return;
    }
    this.panTween = this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: HINT_PAN_MS,
      ease: 'Cubic.easeInOut',
      onUpdate: (tween) => {
        const t = tween.getValue() ?? 1;
        this.viewport.scrollTo(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t);
        this.applyView();
      },
      onComplete: () => (this.panTween = undefined),
    });
  }

  private stopPan(): void {
    this.panTween?.remove();
    this.panTween = undefined;
  }

  private stopHintRing(): void {
    this.hintRingTimer?.remove();
    this.hintRingTimer = undefined;
  }

  /**
   * Reveal: for `ms`, every arrow in `arrowIds` glows and the others are
   * dimmed. Returns false (nothing shown) if none of them is on the board.
   */
  showReveal(arrowIds: readonly string[], ms: number): boolean {
    const free = new Set(arrowIds.filter((id) => this.views.has(id)));
    if (free.size === 0 || this.ended) return false;
    this.revealTimer?.remove();
    this.views.forEach((view, id) => view.setAssist(free.has(id) ? 'free' : 'dim'));
    this.revealTimer = this.time.delayedCall(ms, () => this.endReveal());
    return true;
  }

  /**
   * The lost level continues (GameState.revive, after a rewarded ad): the
   * board looks normal again and takes taps; arrows stay exactly where they were.
   */
  continueAfterFailure(): void {
    if (!this.ended || !this.state.isPlaying) return;
    this.endTimer?.remove();
    this.endTimer = undefined;
    this.ended = false;
    this.board.reset();
  }

  /** Clears every booster highlight (restart, new level, end of the level). */
  clearAssist(): void {
    this.revealTimer?.remove();
    this.revealTimer = undefined;
    this.stopHintRing();
    this.hinted = null;
    this.views.forEach((view) => view.setAssist('none'));
  }

  /** Reveal is over: back to the normal look, keeping a Hint that is still waiting. */
  private endReveal(): void {
    this.revealTimer = undefined;
    this.views.forEach((view, id) => view.setAssist(id === this.hinted ? 'hint' : 'none'));
  }

  /** Resets visuals and interaction state to match the (freshly reset) game state. */
  private rebuild(keepView: boolean): void {
    if (!this.board) return; // scene not created yet; create() will build from the fresh state
    this.cancelGestures();
    const next = this.computeLayout(); // the grid size may have changed
    const sameBoard = sameLayout(this.layout, next);
    this.layout = next;
    this.board.setLayout(this.layout);
    this.staticLayer.setLayout(this.layout);
    if (!keepView || !sameBoard) this.configureView();
    this.endTimer?.remove();
    this.endTimer = undefined;
    this.waveTimer?.remove();
    this.waveTimer = undefined;
    this.clearAssist();
    this.ended = false;
    this.sequencer.cancel();
    this.owners.clear();
    this.pressed = undefined;
    this.clearViews();
    this.fx.clear();
    this.board.reset();
    this.board.playEntrance();
    this.buildArrows();
  }

  private buildArrows(): void {
    const arrows = this.state.getArrows();
    const wave = this.powerUpNext ? powerUpWave(arrows, this.layout.rows, this.layout.cols) : null;
    this.powerUpNext = false;
    const stagger = Math.min(30, INTRO_SPREAD_MS / Math.max(1, arrows.length));
    arrows.forEach((data, index) => {
      const turns = this.state.fixtures.length > 0 ? this.state.exitTrace(data).turns : [];
      const view = new ArrowView(this, data, this.layout, this.arrowLayer, this.fx, index, this.staticLayer, turns);
      view.setActivated(this.state.isActivated(data.id));
      this.views.set(data.id, view);
      if (wave) view.playPowerUp(wave.delays[index]);
      else view.playIntro(60 + index * stagger);
    });
    if (wave) this.playWaveFront(wave.reach);
    // Locks and keys: a key and its padlocks share a colour; a padlock shows only while its key is here.
    const pairs = this.state.lockPairs();
    for (const view of this.views.values()) {
      if (this.state.isCracked(view.data.id)) view.crack(false);
      const key = view.data.lockedBy;
      if (key !== undefined && this.state.has(key)) view.setLock({ role: 'lock', pair: pairs.get(key)! });
      else if (pairs.has(view.data.id)) view.setLock({ role: 'key', pair: pairs.get(view.data.id)! });
    }
    // Twins: both of a pair share a colour and a linked-rings glyph.
    const twins = this.state.twinPairs();
    for (const view of this.views.values()) {
      const pair = twins.get(view.data.id);
      if (pair !== undefined) view.setTwin(pair);
    }
    // Core levels: the core sends out two rings once the arrows have come in.
    const core = this.state.coreId ? this.views.get(this.state.coreId) : undefined;
    if (core && !reducedMotion()) {
      for (const ms of CORE_PULSE_MS) this.time.delayedCall(ms, () => this.views.get(core.data.id) === core && core.pulseCore());
    }
  }

  /** The power-up wave's front: a ring spreading from the grid centre, lighting the arrows as it passes. */
  private playWaveFront(reach: number): void {
    if (reducedMotion()) return;
    const grid = gridBounds(this.layout);
    const color = arrowColor(palette(), 0);
    this.waveTimer = this.time.delayedCall(WAVE_START_MS, () => {
      this.waveTimer = undefined;
      this.fx.ring(grid.centerX, grid.centerY, color, this.layout.cellSize, 0, Math.max(1, reach), WAVE_SPREAD_MS);
    });
  }

  private clearViews(): void {
    this.staticLayer.clear();
    this.views.forEach((v) => v.destroy());
    this.views.clear();
    this.leaving.forEach((v) => v.destroy());
    this.leaving.clear();
  }

  // ---------------------------------------------------------------- input

  /** Applies what the gesture tracker made of the pointer events. Coordinates are canvas (screen) pixels. */
  private handleGestures(events: readonly GestureEvent[]): void {
    if (events.length > 0) this.stopPan(); // the player takes over the view
    for (const e of events) {
      switch (e.type) {
        case 'press':
          this.press(e.x, e.y);
          break;
        case 'drag':
          if (this.pressed) {
            const w = this.viewport.screenToWorld(e);
            if (this.pressed.distanceTo(w.x, w.y) > this.cancelDistance()) this.releasePress();
          }
          break;
        case 'cancelPress':
          this.releasePress();
          break;
        case 'release':
          this.release(e.x, e.y);
          break;
        case 'pan':
          if (this.viewport.canPan) {
            this.viewport.panBy(e.dx, e.dy);
            this.applyView();
          }
          break;
        case 'pinch':
          if (this.viewport.zoomable) {
            this.viewport.zoomAt({ x: e.centerX, y: e.centerY }, this.viewport.zoom * e.scale);
            this.applyView();
          }
          break;
      }
    }
  }

  private press(x: number, y: number): void {
    if (this.ended || !this.state.isPlaying) return;
    this.releasePress();
    // Pressing is allowed while another arrow is still leaving; the move itself
    // is decided on release, by which time the board is usually free again.
    const w = this.viewport.screenToWorld({ x, y });
    const view = this.pickArrow(w.x, w.y);
    if (!view) return;
    this.pressed = view;
    view.setPressed(true);
    // Armour: hold to break the ice (a tap alone does nothing).
    const id = view.data.id;
    if (view.data.armored && !this.state.isCracked(id)) {
      this.hold = { view, start: this.time.now, step: 0 };
      this.options.onFeedback?.({ type: 'crackTick', step: 0 });
    }
  }

  private release(x: number, y: number): void {
    const view = this.pressed;
    if (!view) return;
    if (this.hold?.view === view) {
      // Let go before the ice broke: nothing happens, and the HUD explains the hold.
      this.releasePress();
      this.options.onFeedback?.({ type: 'holdTooShort' });
      return;
    }
    this.releasePress();
    // Finished or stale taps never reach GameState, so they can't cost a life. Animations
    // still playing don't block: the rules already know the board as it is now.
    if (this.ended || !this.state.isPlaying || !this.views.has(view.data.id) || !this.state.has(view.data.id)) return;
    const w = this.viewport.screenToWorld({ x, y });
    if (view.distanceTo(w.x, w.y) > this.cancelDistance()) return;
    this.attemptMove(view);
  }

  private releasePress(): void {
    this.cancelHold();
    this.pressed?.setPressed(false);
    this.pressed = undefined;
  }

  /** Ends a hold that didn't break the ice: the cracks go away. */
  private cancelHold(): void {
    if (!this.hold) return;
    this.hold.view.setIceCrack(0);
    this.hold = null;
  }

  /** Each frame of a hold: the ice cracks step by step, then shatters and the arrow is played. */
  private stepHold(now: number): void {
    const hold = this.hold;
    if (!hold) return;
    const { view } = hold;
    if (this.ended || !this.state.isPlaying || !this.views.has(view.data.id) || !this.state.has(view.data.id) || this.state.isCracked(view.data.id)) {
      this.releasePress();
      return;
    }
    const { progress, step, done } = iceHoldProgress(now - hold.start);
    const newStep = step > hold.step;
    if (newStep && !done) this.options.onFeedback?.({ type: 'crackTick', step });
    hold.step = step;
    if (!done) {
      view.setIceCrack(progress, newStep);
      return;
    }
    // The ice breaks: the crack and the move together (a blocked arrow costs a life, as a tap would).
    this.hold = null;
    this.pressed = undefined;
    view.setPressed(false);
    view.setIceCrack(0);
    const result = this.state.tryMove(view.data.id);
    if (result.kind === 'cracked') {
      this.options.onFeedback?.({ type: 'iceBreak' });
      view.shatterIce();
      this.attemptMove(view);
      return;
    }
    const steps = this.stepsFor(view, result);
    if (steps.length > 0) this.sequencer.run(steps, () => this.afterSequence());
  }

  private cancelGestures(): void {
    this.gestures.cancel();
    this.releasePress();
  }

  private cancelDistance(): number {
    return Math.max(this.layout.cellSize * CANCEL_DISTANCE, this.hitOptions().tolerance * 1.6);
  }

  private hitOptions() {
    return hitOptions(this.layout.cellSize, this.layout.pxPerCss, this.viewport.zoom);
  }

  /**
   * Finds the arrow under a point (world pixels). See render/hitTest.ts: the
   * arrow whose drawn line is clearly nearest, within a fingertip-sized
   * tolerance; nothing when two are about as close; the cell's owner when
   * no line is near.
   */
  private pickArrow(x: number, y: number): ArrowView | undefined {
    const cell = cellAtPoint(this.layout, x, y);
    const owner = cell ? this.state.arrowIdAt(cell.row, cell.col) : undefined;
    // Arrows the rules have already removed (a chain step still waiting its turn) can't be picked.
    const hits = [...this.views.values()].filter((v) => this.state.has(v.data.id)).map((v) => ({ id: v.data.id, distance: v.distanceTo(x, y) }));
    const onFixture = cell !== undefined && cell !== null && this.state.fixtureAt(cell.row, cell.col) !== undefined;
    const id = chooseArrow(owner, hits, this.hitOptions(), onFixture);
    return id === undefined ? undefined : this.views.get(id);
  }

  // ---------------------------------------------------------------- moves

  private attemptMove(view: ArrowView): void {
    const result = this.state.tryMove(view.data.id);
    const steps = this.stepsFor(view, result);
    if (steps.length === 0) return;
    this.sequencer.run(steps, () => this.afterSequence());
  }

  /** A step that animates `view` (see StepOwners: an interrupted earlier step is settled first). */
  private viewStep(view: ArrowView, run: (done: () => void) => void): SequenceStep {
    return this.owners.step(view, run);
  }

  /** Turns a resolved move into the animation steps that show it. */
  private stepsFor(view: ArrowView, result: MoveResult): SequenceStep[] {
    switch (result.kind) {
      case 'cleared': {
        // Bomb blasts: the destroyed arrows shatter where they are, almost together,
        // the moment the first bomb of this move goes off (as it starts to leave),
        // so the explosion and the damage are seen as one event.
        const shattered = result.blast.flatMap((removal, index) => {
          const victim = this.views.get(removal.arrowId);
          return victim ? [this.shatterStep(victim, index === 0)] : [];
        });
        let blastStep = shattered.length > 0 ? this.sequencer.together(shattered, 30, (start, ms) => this.time.delayedCall(ms, start)) : null;
        /** `step` (an arrow leaving), joined by the blast if `leaving` is the first bomb to go. */
        const withBlast = (leaving: ArrowView, step: SequenceStep): SequenceStep => {
          if (!blastStep || !leaving.data.bomb) return step;
          const joined = this.sequencer.together([step, blastStep], BLAST_DELAY_MS, (start, ms) => this.time.delayedCall(ms, start));
          blastStep = null;
          return joined;
        };
        const first = withBlast(view, this.exitStep(view, {}, { type: 'release' }));
        const partner = result.twin ? this.views.get(result.twin.arrowId) : undefined;
        // Twins fly off side by side.
        const steps: SequenceStep[] = [partner ? this.sequencer.together([first, this.exitStep(partner, {}, null)], 0, (start, ms) => this.time.delayedCall(ms, start)) : first];
        result.chain.forEach((removal, index) => {
          const released = this.views.get(removal.arrowId);
          if (!released) return;
          const prev = index > 0 ? result.chain[index - 1].arrowId : null;
          // A twin released with the arrow before it: both leave together.
          if (prev !== null && released.data.twin === prev) return;
          const twin = result.chain[index + 1] && released.data.twin === result.chain[index + 1].arrowId ? this.views.get(result.chain[index + 1].arrowId) : undefined;
          const step = withBlast(released, this.exitStep(released, { auto: true }, { type: 'chain', index }));
          steps.push(twin ? this.sequencer.together([step, this.exitStep(twin, { auto: true }, null)], 0, (start, ms) => this.time.delayedCall(ms, start)) : step);
        });
        // Then the streak bonus: its arrows fly off together, slightly staggered,
        // with the same path-following exit as a tapped arrow. Then red arrows it freed.
        const bonus = result.bonus.flatMap((removal, index) => {
          const swept = this.views.get(removal.arrowId);
          return swept ? [withBlast(swept, this.exitStep(swept, { bonus: true }, { type: 'bonus', index }))] : [];
        });
        if (bonus.length > 0) steps.push(this.sequencer.together(bonus, BONUS_STAGGER_MS, (start, ms) => this.time.delayedCall(ms, start)));
        result.bonusChain.forEach((removal, index) => {
          const released = this.views.get(removal.arrowId);
          if (released) steps.push(withBlast(released, this.exitStep(released, { auto: true }, { type: 'chain', index: result.chain.length + index })));
        });
        // Not set off by an arrow seen leaving (a bomb swept by the collapse): after the rest.
        if (blastStep) steps.push(blastStep);
        // The Core Arrow left: everything still on the board leaves with it, all together
        // (one sound for the whole burst, like the start of a bonus).
        const collapse = result.collapse.flatMap((removal, index) => {
          const swept = this.views.get(removal.arrowId);
          // Index 1: the bonus sound, without the first-bonus tip (that tip explains the streak).
          return swept ? [this.exitStep(swept, { collapse: true }, index === 0 ? { type: 'bonus', index: 1 } : null)] : [];
        });
        if (collapse.length > 0) {
          const stagger = Math.min(COLLAPSE_STAGGER_MS, COLLAPSE_SPREAD_MS / collapse.length);
          steps.push(this.sequencer.together(collapse, stagger, (start, ms) => this.time.delayedCall(ms, start)));
        }
        return steps;
      }

      case 'blocked': {
        if (!result.lifeLost) {
          // Already red and still blocked: a gentle nudge, nothing else.
          return [
            this.viewStep(view, (done) => {
              this.options.onFeedback?.({ type: 'blocked', lifeLost: false });
              view.playNudge(done);
            }),
          ];
        }
        const blocker = this.views.get(result.blockerId);
        // Slide until the tip meets the edge of the blocker's cell: the free
        // cells ahead plus the gap between the resting tip and its cell edge.
        const cell = this.layout.cellSize;
        // A locked arrow doesn't move towards its key (often far away): it bumps in place.
        const locked = view.data.lockedBy === result.blockerId;
        // A twin held back by what blocks its twin bumps in place too, and its twin shows why.
        const ahead = this.state.exitTrace(view.data).cells[result.freePath.length];
        const heldByTwin = view.data.twin !== undefined && (ahead === undefined || this.state.arrowIdAt(ahead.row, ahead.col) !== result.blockerId);
        if (heldByTwin) this.views.get(view.data.twin!)?.playHit(view.data.direction);
        const travel = locked || heldByTwin ? 0 : result.freePath.length * cell + (0.5 - this.layout.style.tipOffset) * cell;
        return [
          this.viewStep(view, (done) =>
            view.playBlocked(
              travel,
              {
                onImpact: () => {
                  blocker?.playHit(view.data.direction);
                  this.options.onFeedback?.({ type: 'blocked', lifeLost: true });
                },
                onComplete: done,
              },
              { activate: true },
            ),
          ),
        ];
      }

      case 'cracked':
        // Armour: a nudge and the sleeve cracks off; nothing leaves, no life lost.
        return [
          this.viewStep(view, (done) => {
            this.options.onFeedback?.({ type: 'blocked', lifeLost: false });
            view.playCrack(done);
          }),
        ];

      case 'ignored':
        return [];
    }
  }

  /** An arrow leaving the board; the step hands over once its tail is off the grid. */
  private exitStep(view: ArrowView, kind: { auto?: boolean; bonus?: boolean; collapse?: boolean }, feedback: FeedbackEvent | null): SequenceStep {
    return this.viewStep(view, (done) => {
      if (feedback) this.options.onFeedback?.(feedback);
      if (this.pressed === view) this.pressed = undefined; // it may be highlighted while waiting for its turn
      if (this.hinted === view.data.id) this.hinted = null; // the hint is used up
      this.views.delete(view.data.id);
      this.leaving.add(view);
      // A key on its way out opens its padlocks.
      for (const other of this.views.values()) if (other.data.lockedBy === view.data.id) other.unlock();
      view.playExit({ onLeftBoard: done, onComplete: () => this.leaving.delete(view) }, kind);
    });
  }

  /** An arrow destroyed by a bomb: it shatters in place; the step hands over at once. */
  private shatterStep(view: ArrowView, sound: boolean): SequenceStep {
    return this.viewStep(view, (done) => {
      if (sound) this.options.onFeedback?.({ type: 'bonus', index: 1 });
      if (this.pressed === view) this.pressed = undefined;
      if (this.hinted === view.data.id) this.hinted = null;
      this.views.delete(view.data.id);
      this.leaving.add(view);
      for (const other of this.views.values()) if (other.data.lockedBy === view.data.id) other.unlock();
      view.playShatter(() => this.leaving.delete(view));
      done();
    });
  }

  /** After a sequence: once nothing is playing any more, start the win or Game Over sequence if the level ended. */
  private afterSequence(): void {
    if (this.ended || this.sequencer.busy) return;
    if (this.state.isWon) this.beginWin();
    else if (this.state.isFailed) this.beginFailure();
  }

  private beginWin(): void {
    this.ended = true;
    this.clearAssist();
    this.releasePress();
    this.options.onLevelSolved();
    this.zoomOutForWin();
    this.board.playWin();
    this.endTimer = this.time.delayedCall(WIN_DIALOG_DELAY, () => {
      this.endTimer = undefined;
      this.options.onCelebrationEnd();
    });
  }

  /** Won while zoomed in or moved: glides back to the whole board so the win plays on the full view. */
  private zoomOutForWin(): void {
    if (!this.viewport.moved) return;
    this.stopPan();
    if (reducedMotion() || !this.viewport.zoomed) {
      this.viewport.reset();
      this.applyView();
      return;
    }
    const a = this.zoomArea({ x: this.layout.x, y: this.layout.y, width: this.layout.width, height: this.layout.height });
    const anchor = { x: a.x + a.width / 2, y: a.y + a.height / 2 };
    const from = this.viewport.zoom;
    this.panTween = this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: WIN_ZOOM_OUT_MS,
      ease: 'Cubic.easeInOut',
      onUpdate: (tween) => {
        const t = tween.getValue() ?? 1;
        this.viewport.zoomAt(anchor, from + (1 - from) * t);
        this.applyView();
      },
      onComplete: () => {
        this.panTween = undefined;
        this.viewport.reset();
        this.applyView();
      },
    });
  }

  private beginFailure(): void {
    this.ended = true;
    this.clearAssist();
    this.releasePress();
    this.options.onLevelLost();
    this.board.playFailure();
    this.endTimer = this.time.delayedCall(FAIL_DIALOG_DELAY, () => {
      this.endTimer = undefined;
      this.options.onLevelFailed();
    });
  }

  /**
   * Makes the board match GameState after animations were cut short: drops
   * views of arrows that are already gone, recolours activated ones, and
   * starts the end sequence if the level is over.
   */
  private syncViewsWithState(): void {
    const present = new Set(this.state.getArrows().map((a) => a.id));
    for (const [id, view] of this.views) {
      if (!present.has(id)) {
        view.destroy();
        this.views.delete(id);
        if (this.hinted === id) this.hinted = null;
      } else {
        view.setActivated(this.state.isActivated(id));
      }
    }
    this.afterSequence();
  }

  // ---------------------------------------------------------------- layout

  private handleResize(): void {
    this.relayout();
  }

  private applyLayout(layout: BoardLayout): void {
    this.layout = layout;
    this.board.setLayout(this.layout);
    this.staticLayer.setLayout(this.layout);
    this.configureView(); // a new size or orientation: fit the board again
    this.fx.clear();
    // Pixel paths of arrows mid-exit are stale now; they are already gone
    // logically, so just drop them. Resting arrows re-fit and cancel any bump.
    this.leaving.forEach((v) => v.destroy());
    this.leaving.clear();
    this.views.forEach((v) => v.setLayout(this.layout));
    this.sequencer.cancel();
    this.owners.clear();
    this.releasePress();
    this.syncViewsWithState(); // a chain may have been mid-way: catch the board up with the rules
  }

  private computeLayout(): BoardLayout {
    return computeBoardLayout(this.boardFrame(), this.state.rows, this.state.cols, this.pxPerCss());
  }

  /** Canvas pixels per CSS pixel (the canvas renders at device resolution). */
  private pxPerCss(): number {
    const width = this.game.canvas.getBoundingClientRect().width;
    return width > 0 ? this.scale.width / width : 1;
  }

  /** Sets the zoom limits for the current board and fits it. */
  private configureView(): void {
    this.stopPan();
    const l = this.layout;
    const slot: Rect = { x: l.x, y: l.y, width: l.width, height: l.height };
    this.viewport.configure({ x: 0, y: 0, width: this.scale.width, height: this.scale.height }, slot, maxZoomFor(l.cellSize, l.pxPerCss), this.zoomArea(slot), ZOOM_EDGE_CSS * l.pxPerCss, ZOOM_OVERSCROLL, true);
    this.applyView();
  }

  /** The zoom area in canvas pixels: the board's part of the screen, never smaller than the slot. */
  private zoomArea(slot: Rect): Rect {
    const canvas = this.game.canvas.getBoundingClientRect();
    const area = this.options.boardArea?.();
    if (!area || canvas.width === 0 || area.width === 0 || area.height === 0) return slot;
    const ratio = this.scale.width / canvas.width;
    const x = Math.min(slot.x, (area.left - canvas.left) * ratio);
    const y = Math.min(slot.y, (area.top - canvas.top) * ratio);
    const right = Math.max(slot.x + slot.width, (area.left + area.width - canvas.left) * ratio);
    const bottom = Math.max(slot.y + slot.height, (area.top + area.height - canvas.top) * ratio);
    return { x, y, width: right - x, height: bottom - y };
  }

  /** Points the Phaser camera at the viewport's transform: screen = view.x + (world − scroll) × zoom. */
  private applyView(): void {
    const cam = this.cameras.main;
    const v = this.viewport.view;
    cam.setViewport(v.x, v.y, v.width, v.height);
    cam.setOrigin(0, 0);
    cam.setZoom(this.viewport.zoom);
    cam.setScroll(this.viewport.scroll.x, this.viewport.scroll.y);
    this.staticLayer?.setZoom(this.viewport.zoom);
    // Zoomed: the resting-arrow cache covers only what is on screen, so it stays sharp.
    const s = this.viewport.scroll;
    const z = this.viewport.zoom;
    this.staticLayer?.setView(this.viewport.zoomed ? { x: s.x, y: s.y, width: v.width / z, height: v.height / z } : undefined);
    this.options.onViewChange?.(this.viewport.moved, this.viewport.zoomable);
  }

  /** The board slot's rectangle in canvas (device) pixels; the whole canvas if the slot isn't laid out. */
  private boardFrame(): Rect {
    const canvas = this.game.canvas.getBoundingClientRect();
    const slot = this.options.boardSlot.getBoundingClientRect();
    if (canvas.width === 0 || slot.width === 0 || slot.height === 0) {
      return { x: 0, y: 0, width: this.scale.width, height: this.scale.height };
    }
    const ratio = this.scale.width / canvas.width;
    return {
      x: (slot.left - canvas.left) * ratio,
      y: (slot.top - canvas.top) * ratio,
      width: slot.width * ratio,
      height: slot.height * ratio,
    };
  }
}

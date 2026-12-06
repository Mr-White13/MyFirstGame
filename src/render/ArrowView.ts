import Phaser from 'phaser';
import { DIRECTION_VECTORS } from '../core/Arrow';
import type { ArrowData, Cell, Direction } from '../core/types';
import type { FxLayer } from './FxLayer';
import { cellCenter, gridBounds, type BoardLayout, type Point } from './layout';
import { decorationScale, reducedMotion } from './motion';
import { distanceToPolyline, MeasuredPolyline, type MutablePoint } from './polyline';
import { POWER_UP_MS } from './powerUpWave';
import { arrowColor, lighten, lockColor, mixColors, palette, type CanvasPalette } from './theme';
import { unitCircle } from './unitCircle';

export interface ExitCallbacks {
  /** The tail has crossed the grid edge: the board is free again. */
  onLeftBoard: () => void;
  /** The arrow has faded out and been destroyed. */
  onComplete: () => void;
}

export interface BlockedCallbacks {
  /** The tip has reached the blocking arrow. */
  onImpact: () => void;
  /** The arrow is back at rest. */
  onComplete: () => void;
}

/** Starts moving immediately, then accelerates: feels snappier than a pure ease-in. */
const launchEase = (t: number): number => 0.3 * t + 0.7 * t * t;
/** Corner arcs: at least this many segments, more on large cells (about one per 4 px of arc). */
const CORNER_STEPS = 6;
const CORNER_STEP_PX = 4;
const MAX_CORNER_STEPS = 24;
/** Opacity of an arrow waiting for the power-up wave: visible, but clearly "off". */
const POWER_UP_DIM = 0.16;
/** How much of their colour the arrows Reveal does not point at keep, so the free ones stand out on dense boards. */
const ASSIST_DIM = 0.35;

/**
 * Booster highlights (see boosters/Boosters.ts). `hint`: the one arrow a Hint
 * points at. `free`: an arrow Reveal shows as able to escape. `dim`: every
 * other arrow while Reveal is showing.
 */
export type AssistMode = 'none' | 'hint' | 'free' | 'dim';

/** Unit-circle points for the triangle-fan discs (caps, sockets): enough for a smooth edge at arrow sizes. */
const DISC_STEPS = 14;
const { cos: DISC_COS, sin: DISC_SIN } = unitCircle(DISC_STEPS);
/**
 * A smooth shield outline, centred on (0, 0), about one unit tall: a gently
 * arched top, straight sides and two curves meeting in a point at the
 * bottom. Clockwise on screen, with each point's outward normal, so the rim
 * and the inner bevel are even offsets of the same shape (not a rescale).
 */
const SHIELD: readonly { x: number; y: number; nx: number; ny: number }[] = (() => {
  const pts: { x: number; y: number }[] = [];
  const quad = (a: number[], c: number[], b: number[], steps: number, from: number) => {
    for (let i = from; i <= steps; i++) {
      const t = i / steps;
      const u = 1 - t;
      pts.push({ x: u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], y: u * u * a[1] + 2 * u * t * c[1] + t * t * b[1] });
    }
  };
  quad([-0.42, -0.4], [0, -0.58], [0.42, -0.4], 8, 0); // top
  quad([0.42, -0.4], [0.42, -0.2], [0.42, 0], 2, 1); // right side
  quad([0.42, 0], [0.4, 0.36], [0, 0.56], 10, 1); // bottom right
  quad([0, 0.56], [-0.4, 0.36], [-0.42, 0], 10, 1); // bottom left
  quad([-0.42, 0], [-0.42, -0.2], [-0.42, -0.4], 2, 1); // left side, back to the start
  pts.pop(); // the last point repeats the first
  return pts.map((p, i) => {
    const prev = pts[(i + pts.length - 1) % pts.length];
    const next = pts[(i + 1) % pts.length];
    let nx = next.y - prev.y;
    let ny = prev.x - next.x;
    const len = Math.hypot(nx, ny) || 1;
    nx /= len;
    ny /= len;
    if (nx * p.x + ny * (p.y - 0.05) < 0) {
      nx = -nx;
      ny = -ny;
    }
    return { x: p.x, y: p.y, nx, ny };
  });
})();
const SHIELD_BUF = SHIELD.map(() => ({ x: 0, y: 0 }));
/** Smoke from a bomb: a dark warm grey that reads on both themes. */
const SMOKE_COLOR = 0x4a4048;
/** Ice blue-white for the cracks and shards of a hold-to-break armour. */
const ICE_COLOR = 0xd8f4ff;

/**
 * Visual representation of one arrow. Holds no game rules: the scene tells
 * it what happened and it animates accordingly.
 *
 * The arrow is drawn as a window of fixed length sliding along a path made of
 * its own body (with rounded turns) plus a straight runway past the board
 * edge. `offset` is how far that window has moved, so 0 = resting and growing
 * values = moving forward.
 */
export class ArrowView {
  readonly graphics: Phaser.GameObjects.Graphics;
  private layout: BoardLayout;
  /** Body path at rest: [tail stub] → cell centres (rounded turns) → tip. Used for hit testing. */
  private restPath: Point[] = [];
  /** restPath plus a runway leading off-screen, measured once so per-frame slicing is cheap. */
  private path = new MeasuredPolyline([{ x: 0, y: 0 }]);
  /** Reused point buffers: redraw() allocates nothing per frame. */
  private readonly shaftBuf: MutablePoint[] = [];
  private readonly pieceBuf: MutablePoint[] = [];
  /** The armour plating path (shorter than the shaft). */
  private readonly plateBuf: MutablePoint[] = [];
  private readonly tipBuf: MutablePoint = { x: 0, y: 0 };
  private readonly probeBuf: MutablePoint = { x: 0, y: 0 };
  private bodyLength = 0;
  /** Path length from the tip through the mirrors on its way out (0 without mirrors). */
  private routeExtra = 0;
  private offset = 0;
  private color: number;
  /** Set once the arrow is activated (tapped while blocked): it rests in red, drawn as a dashed tube. */
  private activated = false;
  /** Key or padlock glyph (locks and keys), with its pair colour index; null for none. */
  private lock: { readonly role: 'key' | 'lock'; readonly pair: number } | null = null;
  /** Twins: the pair number (colour and glyph), or null. */
  private twinPair: number | null = null;
  /** Armour still on (an armoured arrow before its first tap with a clear way out). */
  private armor: boolean;
  /** Hold to break the ice: how far the armour has cracked (0 = whole, 1 = about to shatter). */
  private iceCrack = 0;
  private pressed = false;
  /** Length of the energy trail drawn behind the tail while leaving. */
  private trail = 0;
  private flashTimer?: Phaser.Time.TimerEvent;
  /** Exit/bump animations are counter tweens (they target no object), so track them to stop them. */
  private motion?: Phaser.Tweens.Tween;
  private assist: AssistMode = 'none';
  /** Strength of the booster glow, 0..1 (pulses unless motion is reduced). */
  private assistGlow = 0;
  private assistTween?: Phaser.Tweens.Tween;

  constructor(
    private readonly scene: Phaser.Scene,
    readonly data: ArrowData,
    layout: BoardLayout,
    parent: Phaser.GameObjects.Container,
    private readonly fx: FxLayer,
    /** Position in level order; picks the arrow's colour in multi-colour themes. */
    private readonly colorIndex = 0,
    /** The resting-arrow cache, told when this arrow is redrawn while at rest (see StaticArrowLayer). */
    private readonly cache?: { invalidate(): void },
    /** Mirrors and portals on its way out, in order, with the direction it leaves each in (see traceExit). */
    private readonly turns: readonly { readonly cell: Cell; readonly direction: Direction; readonly to?: Cell }[] = [],
  ) {
    this.armor = data.armored === true;
    this.color = this.baseColor;
    this.graphics = scene.add.graphics();
    parent.add(this.graphics);
    this.layout = layout;
    this.rebuildPath();
    this.redraw();
  }

  /**
   * Re-fits the arrow to a new board size. Any in-place animation is cut
   * short, because its pixel distances belong to the old layout.
   */
  setLayout(layout: BoardLayout): void {
    const assist = this.assist;
    this.stopAnimations();
    this.resetPose();
    this.layout = layout;
    this.rebuildPath();
    this.setAssist(assist);
    this.redraw();
  }

  /**
   * Shows or clears a booster highlight. Glowing arrows take the theme's
   * success colour (the colour of "this can leave") with a brighter halo and
   * a soft pulse (steady with reduced motion); dimmed ones fade back. Nothing
   * about the arrow changes: it is tapped and moves exactly as before.
   */
  setAssist(mode: AssistMode): void {
    if (mode === this.assist) return;
    this.assistTween?.remove();
    this.assistTween = undefined;
    this.assist = mode;
    const glowing = mode === 'hint' || mode === 'free';
    this.assistGlow = glowing ? 1 : 0;
    if (glowing && !reducedMotion()) {
      this.assistTween = this.scene.tweens.addCounter({
        from: 1,
        to: 0.4,
        duration: mode === 'hint' ? 650 : 480,
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1,
        onUpdate: (tween) => {
          this.assistGlow = tween.getValue() ?? 1;
          this.redraw();
        },
      });
    }
    this.redraw();
  }

  /** The resting tip (head) of the arrow, in world pixels. */
  get tip(): Point {
    return this.restPath[this.restPath.length - 1] ?? { x: 0, y: 0 };
  }

  /** A ring at the arrow's tip, marking where a Hint points (decoration: none with reduced motion or effects off). */
  pulseRing(): void {
    const tip = this.restPath[this.restPath.length - 1];
    if (tip) this.fx.ring(tip.x, tip.y, lighten(palette().success, 0.25), this.layout.cellSize, 0.2, 1.1, 520);
  }

  /**
   * True while the arrow is at rest and looks exactly as recorded: no
   * movement, flash, press highlight or tween. Resting arrows are drawn from
   * the shared cache; the rest are live Graphics.
   */
  get isStatic(): boolean {
    return (
      !this.motion &&
      !this.flashTimer &&
      !this.pressed &&
      this.assist === 'none' &&
      this.offset === 0 &&
      this.trail === 0 &&
      !this.scene.tweens.isTweening(this.graphics)
    );
  }

  /** Distance in pixels from a point to the resting arrow body. */
  distanceTo(x: number, y: number): number {
    return distanceToPolyline(this.restPath, { x, y });
  }

  /** Subtle highlight while a finger or mouse button is held on the arrow. */
  setPressed(pressed: boolean): void {
    if (this.pressed === pressed) return;
    this.pressed = pressed;
    this.redraw();
  }

  /**
   * Activated arrows stay red until they leave the board, so the player can
   * see which arrows are waiting to be released by a chain reaction.
   */
  /** Shows this arrow as a key or as locked (a glyph in the pair's colour), or neither. */
  setLock(lock: { readonly role: 'key' | 'lock'; readonly pair: number } | null): void {
    this.lock = lock;
    if (!this.motion && !this.flashTimer) {
      this.color = this.baseColor;
      this.redraw();
    }
  }

  /** Twins: the pair number, so both wear the pair's colour and a linked-rings glyph; null for none. */
  setTwin(pair: number | null): void {
    this.twinPair = pair;
    if (!this.motion && !this.flashTimer) {
      this.color = this.baseColor;
      this.redraw();
    }
  }

  /** Its key has left: the padlock pops open (two rings in the pair colour) and disappears. */
  unlock(): void {
    if (this.lock?.role !== 'lock') return;
    const color = lockColor(palette(), this.lock.pair);
    this.lock = null;
    if (!this.motion && !this.flashTimer) this.color = this.baseColor; // back to the normal arrow colour
    const at = this.markerPoint();
    const cell = this.layout.cellSize;
    this.fx.ring(at.x, at.y, color, cell, 0.2, 1.4, 420);
    this.fx.ring(at.x, at.y, color, cell, 0.1, 0.7, 300);
    if (!this.motion) this.redraw();
  }

  /** Where markers sit at rest: on the shaft, a bit behind the middle. */
  private markerPoint(): Point {
    const cell = this.layout.cellSize;
    const shaftEnd = this.bodyLength - cell * this.layout.style.headLength * 0.55;
    return this.path.pointAt(Math.max(0, shaftEnd) * 0.45, this.probeBuf);
  }

  /**
   * The armour breaks off: a white flash and a steel ring from the shield,
   * steel shards flying from along the body, and the plating is gone.
   * `effects` false only drops the plating (a resumed level).
   */
  crack(effects = true): void {
    if (!this.armor) return;
    this.armor = false;
    if (effects) {
      const at = this.markerPoint();
      const cell = this.layout.cellSize;
      const p = palette();
      this.fx.blob(at.x, at.y, 0xffffff, cell, 0.2, 0.8, 180, 0.9);
      this.fx.ring(at.x, at.y, p.armor, cell, 0.25, 1.6, 420, 0.1);
      const cells = this.data.cells;
      const picks = Math.min(4, cells.length);
      for (let i = 0; i < picks; i++) {
        const c = cells[Math.round((i * (cells.length - 1)) / Math.max(1, picks - 1))];
        const from = cellCenter(this.layout, c);
        this.fx.burst(from.x, from.y, 0, 0, i % 2 === 0 ? p.armor : lighten(p.armor, 0.5), cell, 6, Math.PI);
      }
    }
    if (!this.motion) this.redraw();
  }

  /**
   * Hold to break the ice: cracks spread over the shield and the plating as
   * `progress` grows (0 clears them), with a few ice chips at each new step.
   */
  setIceCrack(progress: number, chip = false): void {
    if (!this.armor) return;
    const next = Math.max(0, Math.min(1, progress));
    if (chip && next > 0) {
      const at = this.markerPoint();
      this.fx.burst(at.x, at.y, 0, 0, ICE_COLOR, this.layout.cellSize, 3 + Math.round(next * 4), Math.PI);
    }
    if (next === this.iceCrack) return;
    this.iceCrack = next;
    if (!this.motion) this.redraw();
  }

  /** The ice shatters at the end of a hold: icy shards and a flash on top of the usual armour break. */
  shatterIce(): void {
    if (!this.armor) return;
    const at = this.markerPoint();
    const cell = this.layout.cellSize;
    this.fx.blob(at.x, at.y, ICE_COLOR, cell, 0.3, 1.2, 260, 0.8);
    this.fx.burst(at.x, at.y, 0, 0, ICE_COLOR, cell, 12, Math.PI);
    this.fx.burst(at.x, at.y, 0, 0, 0xffffff, cell, 6, Math.PI);
    this.iceCrack = 0;
    this.crack(true);
  }

  /** The first tap on an armoured arrow: a short push forward and back, then the armour cracks. */
  playCrack(onComplete: () => void): void {
    this.crack();
    this.playNudge(onComplete);
  }

  /**
   * The bomb on this arrow goes off at its marker: fireball, shockwave,
   * sparks and smoke (FxLayer.explosion), and a short shake of the board.
   */
  private explode(): void {
    const p = palette();
    const at = this.markerPoint();
    this.fx.explosion(at.x, at.y, this.layout.cellSize, p.bomb, lighten(p.bomb, 0.55), SMOKE_COLOR);
    if (!reducedMotion() && decorationScale() > 0) this.scene.cameras.main.shake(220, 0.006);
  }

  /**
   * Destroyed by a bomb: the arrow glows white-hot, breaks into burning
   * fragments along its body and burns out where it lies (it never flies).
   * A bomb destroyed this way goes off too. `onGone` when it has faded.
   */
  playShatter(onGone: () => void): void {
    this.stopAnimations();
    this.resetPose();
    const p = palette();
    const cell = this.layout.cellSize;
    if (this.data.bomb) this.explode();
    // Fragments from up to five cells spread along the body.
    const cells = this.data.cells;
    const picks = Math.min(5, cells.length);
    for (let i = 0; i < picks; i++) {
      const c = cells[Math.round((i * (cells.length - 1)) / Math.max(1, picks - 1))];
      const at = cellCenter(this.layout, c);
      this.fx.burst(at.x, at.y, 0, 0, i % 2 === 0 ? p.bomb : lighten(p.bomb, 0.55), cell, 5, Math.PI);
    }
    this.color = 0xffffff;
    this.redraw();
    // White-hot for a moment, then burning orange, then gone.
    this.scene.time.delayedCall(reducedMotion() ? 0 : 70, () => {
      if (!this.graphics.active) return;
      this.color = lighten(p.bomb, 0.35);
      this.redraw();
    });
    this.scene.tweens.add({
      targets: this.graphics,
      alpha: 0,
      delay: reducedMotion() ? 0 : 90,
      duration: reducedMotion() ? 80 : 300,
      ease: 'Quad.easeIn',
      onComplete: () => {
        onGone();
        this.destroy();
      },
    });
  }

  setActivated(activated: boolean): void {
    this.activated = activated;
    if (!this.flashTimer && !this.motion) {
      this.color = this.baseColor;
      this.redraw();
    }
  }

  /**
   * Picks up the active theme's colours. A running animation keeps its
   * effect colours and settles into the new resting colour when it ends.
   */
  refreshTheme(): void {
    if (!this.flashTimer && !this.motion) this.color = this.baseColor;
    this.redraw();
  }

  /** Fade/slide-in used when the level (re)starts. Input is never blocked by it. */
  playIntro(delay: number): void {
    if (reducedMotion()) return;
    this.graphics.setAlpha(0);
    this.graphics.y = this.layout.cellSize * 0.12;
    this.scene.tweens.add({ targets: this.graphics, alpha: 1, y: 0, delay, duration: 220, ease: 'Cubic.easeOut' });
  }

  /**
   * Very hard levels' intro: the arrow waits dimmed ("power off") until the
   * wave reaches it after `delay` ms, then lights up with a bright flash that
   * settles into its resting colour. Input is never blocked: a tap cuts it short.
   */
  playPowerUp(delay: number): void {
    if (reducedMotion()) return;
    const bright = lighten(this.baseColor, 0.3 + 0.4 * decorationScale());
    this.graphics.setAlpha(POWER_UP_DIM);
    this.motion = this.scene.tweens.addCounter({
      from: 0,
      to: 1,
      delay,
      duration: POWER_UP_MS,
      ease: 'Cubic.easeOut',
      onUpdate: (tween) => {
        const t = tween.getValue() ?? 1;
        this.graphics.setAlpha(POWER_UP_DIM + (1 - POWER_UP_DIM) * Math.min(1, t * 2));
        this.color = mixColors(this.baseColor, bright, 1 - t);
        this.redraw();
      },
      onComplete: () => {
        this.motion = undefined;
        this.color = this.baseColor;
        this.graphics.setAlpha(1);
        this.redraw();
      },
    });
  }

  /**
   * Slides the arrow along its body and off the board, then destroys it.
   * `auto` marks a release by a chain reaction: it launches from red with a
   * purple ring instead of the cyan-to-green flash of a tapped arrow.
   */
  /** `auto`: a red arrow released by a chain reaction. `bonus`: a normal arrow cleared by a streak bonus. */
  /** `collapse`: an arrow leaving together with the Core Arrow. */
  playExit(callbacks: ExitCallbacks, options: { auto?: boolean; bonus?: boolean; collapse?: boolean } = {}): void {
    this.stopAnimations();
    this.resetPose();
    this.pressed = false;
    this.graphics.setDepth(1); // travel above resting arrows

    const cell = this.layout.cellSize;
    const view = this.scene.scale;
    const distance = this.bodyLength + this.routeExtra + Math.max(view.width, view.height);
    const duration = Phaser.Math.Clamp((distance / (cell * 26)) * 1000, 300, 520);
    const grid = gridBounds(this.layout);
    const v = DIRECTION_VECTORS[this.data.direction];
    const decoration = decorationScale();
    const p = palette();
    let leftAtProgress: number | null = null;
    let headOut = false;

    const tip = this.restPath[this.restPath.length - 1];
    // A bomb goes off where it stood.
    if (this.data.bomb) this.explode();
    // A collected Energy Arrow sends out a gold ring (decoration only: the point was awarded when the rules removed it).
    if (this.data.energy) this.fx.ring(tip.x, tip.y, p.energy, cell, 0.2, 0.95, 380);
    // The Core Arrow leaving: a wide double ring that announces the collapse of the board.
    if (this.data.core) {
      this.fx.ring(tip.x, tip.y, p.coreArrow, cell, 0.3, 3.2, 620);
      this.fx.ring(tip.x, tip.y, p.coreArrow, cell, 0.2, 1.8, 460);
    }
    if (options.collapse) {
      this.fx.ring(tip.x, tip.y, p.coreArrow, cell, 0.12, 0.6, 280);
    } else if (options.auto) {
      this.fx.ring(tip.x, tip.y, p.chain, cell, 0.15, 0.75, 320);
      this.fx.burst(tip.x, tip.y, v.dCol, v.dRow, p.chain, cell, 5, 1.4);
    } else if (options.bonus) {
      // Bonus: a wider double ring in the arrow's own success colour, so it reads as "swept along".
      this.fx.ring(tip.x, tip.y, p.success, cell, 0.15, 0.85, 340);
      this.fx.ring(tip.x, tip.y, p.success, cell, 0.1, 0.45, 220);
    } else {
      this.fx.ring(tip.x, tip.y, p.success, cell, 0.12, 0.5, 240);
    }
    const launchColor = options.auto ? p.error : p.success;

    this.motion = this.scene.tweens.addCounter({
      from: 0,
      to: distance,
      duration,
      ease: launchEase,
      onUpdate: (tween) => {
        this.offset = tween.getValue() ?? 0;
        // A short white-green flash at launch, settling into success green.
        const flash = Math.max(0, 1 - tween.elapsed / 140);
        this.color = flash > 0 ? mixColors(p.success, lighten(launchColor, 0.4), flash) : p.success;
        this.trail = Math.min(this.offset, cell * this.layout.style.trailLength * decoration);

        // Sparks where the head breaks through the edge of the grid.
        if (!headOut) {
          const head = this.pointAt(this.offset + this.bodyLength);
          if (!Phaser.Geom.Rectangle.Contains(grid, head.x, head.y)) {
            headOut = true;
            const edge = clampToRect(head, grid);
            this.fx.burst(edge.x, edge.y, v.dCol, v.dRow, p.success, cell, 9);
            this.fx.ring(edge.x, edge.y, p.success, cell, 0.1, 0.6, 300);
          }
        }

        const tail = this.pointAt(this.offset);
        if (leftAtProgress === null && !Phaser.Geom.Rectangle.Contains(grid, tail.x, tail.y)) {
          leftAtProgress = tween.progress;
          callbacks.onLeftBoard();
        }
        // Fade only once off the grid, so the whole slide across the board stays crisp.
        if (leftAtProgress !== null) {
          const fade = (tween.progress - leftAtProgress) / Math.max(0.0001, 1 - leftAtProgress);
          this.graphics.setAlpha(1 - fade);
        }
        this.redraw();
      },
      onComplete: () => {
        this.motion = undefined;
        if (leftAtProgress === null) callbacks.onLeftBoard();
        this.destroy();
        callbacks.onComplete();
      },
    });
  }

  /**
   * Feedback for an invalid move: turn red, slide forward until the tip
   * touches the blocking arrow, then spring back. `travel` is in pixels.
   */
  playBlocked(travel: number, callbacks: BlockedCallbacks, options: { activate?: boolean } = {}): void {
    this.stopAnimations();
    this.resetPose();
    this.pressed = false;
    this.color = palette().error;

    const cell = this.layout.cellSize;
    const v = DIRECTION_VECTORS[this.data.direction];
    const outDuration = Phaser.Math.Clamp(60 + (travel / cell) * 45, 70, 190);
    const back = () => {
      this.motion = this.scene.tweens.addCounter({
        from: travel,
        to: 0,
        duration: outDuration * 1.4,
        ease: 'Quad.easeOut',
        onUpdate: (tween) => this.setOffset(tween.getValue() ?? 0),
        onComplete: () => {
          this.motion = undefined;
          this.setOffset(0);
          if (options.activate) {
            // From now on the arrow rests in red; a red ring marks the moment it was activated.
            this.activated = true;
            const head = this.restPath[this.restPath.length - 1];
            this.fx.ring(head.x, head.y, palette().error, cell, 0.2, 0.7, 300);
          }
          this.flash(lighten(palette().error, 0.35), 140);
          callbacks.onComplete();
        },
      });
    };

    this.motion = this.scene.tweens.addCounter({
      from: 0,
      to: travel,
      duration: outDuration,
      ease: 'Quad.easeIn',
      onUpdate: (tween) => this.setOffset(tween.getValue() ?? 0),
      onComplete: () => {
        // Small orange sparks bouncing back off the blocker at the point of contact.
        const tip = this.pointAt(this.offset + this.bodyLength);
        this.fx.burst(tip.x, tip.y, -v.dCol, -v.dRow, palette().warning, cell, 5, 1.1);
        this.fx.ring(tip.x, tip.y, palette().warning, cell, 0.08, 0.35, 220);
        callbacks.onImpact();
        back();
      },
    });
  }

  /**
   * Gentle feedback for tapping an arrow that is already red and still
   * blocked: a short nudge, no impact, no penalty.
   */
  playNudge(onComplete: () => void): void {
    this.stopAnimations();
    this.resetPose();
    const distance = this.layout.cellSize * 0.1;
    this.color = lighten(this.baseColor, 0.3);
    this.motion = this.scene.tweens.addCounter({
      from: 0,
      to: distance,
      duration: 70,
      ease: 'Quad.easeOut',
      yoyo: true,
      onUpdate: (tween) => this.setOffset(tween.getValue() ?? 0),
      onComplete: () => {
        this.motion = undefined;
        this.color = this.baseColor;
        this.setOffset(0);
        onComplete();
      },
    });
  }

  /** Reaction of the arrow that was hit: flashes orange and gets knocked in the hit direction. */
  playHit(direction: Direction): void {
    this.scene.tweens.killTweensOf(this.graphics);
    this.resetPose();
    this.flash(palette().warning, 380);
    const v = DIRECTION_VECTORS[direction];
    const knock = this.layout.cellSize * 0.07;
    this.scene.tweens.add({
      targets: this.graphics,
      x: v.dCol * knock,
      y: v.dRow * knock,
      duration: 60,
      ease: 'Quad.easeOut',
      yoyo: true,
    });
  }

  destroy(): void {
    this.stopAnimations();
    this.graphics.destroy();
  }

  private stopAnimations(): void {
    // Any animation of the arrow itself (leaving, bumping, re-fitting) ends its booster highlight.
    this.assistTween?.remove();
    this.assistTween = undefined;
    this.assist = 'none';
    this.assistGlow = 0;
    this.flashTimer?.remove();
    this.flashTimer = undefined;
    this.motion?.remove();
    this.motion = undefined;
    this.scene.tweens.killTweensOf(this.graphics);
  }

  /** Resting colour: the theme's arrow colour, or the error colour once activated. */
  private get baseColor(): number {
    const p = palette();
    if (this.activated) return p.error;
    if (this.data.core) return p.coreArrow;
    // A key and the arrows it locks wear their pair's colour, so they match across the board.
    if (this.lock) return lockColor(p, this.lock.pair);
    // Twins wear their pair's colour too.
    if (this.twinPair !== null) return lockColor(p, this.twinPair);
    return arrowColor(p, this.colorIndex);
  }

  /**
   * Back to the resting look: no offset, no tint, fully visible. Every
   * animation starts here, so an arrow that was drawn from the resting cache
   * (hidden Graphics) is always shown live while it moves.
   */
  private resetPose(): void {
    this.offset = 0;
    this.trail = 0;
    this.color = this.baseColor;
    this.graphics.setAlpha(1).setPosition(0, 0).setVisible(true);
  }

  private flash(color: number, duration: number): void {
    this.flashTimer?.remove();
    this.color = color;
    this.redraw();
    this.flashTimer = this.scene.time.delayedCall(duration, () => {
      this.flashTimer = undefined;
      this.color = this.baseColor;
      this.redraw();
    });
  }

  private setOffset(offset: number): void {
    this.offset = offset;
    this.redraw();
  }

  /** The point `distance` along the travel path (a shared buffer: read it before the next call). */
  private pointAt(distance: number): Point {
    return this.path.pointAt(distance, this.probeBuf);
  }

  /** Builds the travel path in pixels: [tail stub] → cell centres with rounded turns → tip → runway. */
  private rebuildPath(): void {
    const { cellSize } = this.layout;
    const v = DIRECTION_VECTORS[this.data.direction];
    const centres = this.data.cells.map((c) => cellCenter(this.layout, c));
    const head = centres[centres.length - 1];

    const points: Point[] = [];
    if (centres.length === 1) {
      // A single-cell arrow still needs a visible shaft behind its head.
      points.push({ x: head.x - v.dCol * cellSize * this.layout.style.stubLength, y: head.y - v.dRow * cellSize * this.layout.style.stubLength });
    }
    points.push(...roundCorners(centres, cellSize * this.layout.style.cornerRadius));
    const tip = { x: head.x + v.dCol * cellSize * this.layout.style.tipOffset, y: head.y + v.dRow * cellSize * this.layout.style.tipOffset };
    points.push(tip);
    this.restPath = points;
    this.bodyLength = new MeasuredPolyline(points).length;

    // Mirrors bend the way out: it runs through each mirror's centre and turns there.
    // A portal is a jump: into one portal's centre, then on from its twin's centre.
    const bends: Point[] = [];
    const jumps = new Set<number>();
    for (const t of this.turns) {
      bends.push(cellCenter(this.layout, t.cell));
      if (t.to) {
        jumps.add(points.length + bends.length);
        bends.push(cellCenter(this.layout, t.to));
      }
    }
    this.routeExtra = bends.length > 0 ? new MeasuredPolyline([...points, ...bends], jumps).length - this.bodyLength : 0;
    const from = bends.at(-1) ?? tip;
    const out = DIRECTION_VECTORS[this.turns.at(-1)?.direction ?? this.data.direction];
    // Runway long enough for the whole arrow to leave any canvas size.
    const runway = this.bodyLength + 2 * Math.max(this.scene.scale.width, this.scene.scale.height);
    this.path = new MeasuredPolyline([...points, ...bends, { x: from.x + out.dCol * runway, y: from.y + out.dRow * runway }], jumps);
  }

  /**
   * Draws the arrow at its current offset. Called once per animation frame
   * for a moving arrow only; resting arrows keep their recorded commands.
   * Everything is cut from the measured path into reused buffers, strokes
   * are single joined paths, and caps are small triangle fans, so Phaser has
   * little geometry to rebuild each frame.
   */
  private redraw(): void {
    if (this.isStatic) this.cache?.invalidate();
    const g = this.graphics.clear();
    const p = palette();
    const cell = this.layout.cellSize;
    const style = this.layout.style;
    const start = this.offset;
    const end = this.offset + this.bodyLength;
    if (this.bodyLength <= 0) return;

    const tip = this.path.pointAt(end, this.tipBuf);
    const v = DIRECTION_VECTORS[this.data.direction];
    const headLength = cell * style.headLength;
    const halfWidth = cell * style.headHalfWidth;
    const bodyWidth = cell * style.bodyWidth;
    let color = this.pressed ? lighten(this.color, 0.35) : this.color;
    // Booster glow: a bright, near-white tint of the success colour, so it stands out
    // even where the arrows are already cyan or green. Only on the resting colour, so
    // collisions and exits look as always.
    if (this.assistGlow > 0 && this.color === this.baseColor) color = mixColors(color, lighten(mixColors(color, p.success, 0.6), 0.55), this.assistGlow);
    // Dimmed (Reveal points elsewhere): blended toward the board, not made translucent,
    // so the layered glow strokes don't show through each other.
    const dimmed = this.assist === 'dim' && this.color === this.baseColor && !this.pressed;
    if (dimmed) color = mixColors(p.well, color, ASSIST_DIM);
    const haloBoost = this.pressed ? 1.6 : dimmed ? 0.5 : 1 + 1.4 * this.assistGlow;
    const moving = this.motion !== undefined && this.offset > 0;

    // Energy trail: three tapered, fading pieces over the cells just vacated.
    if (this.trail > 1) {
      const pieces = 3;
      for (let i = 0; i < pieces; i++) {
        const to = start - this.trail * (1 - (i + 1) / pieces);
        // Never across a portal: only the part on this side of the last jump.
        const from = Math.max(start - this.trail * (1 - i / pieces), this.lastJumpBefore(to));
        const n = from < to ? this.path.sliceInto(Math.max(0, from), Math.max(0, to), this.pieceBuf) : 0;
        const strength = (i + 1) / pieces;
        if (n >= 2) {
          g.lineStyle(bodyWidth * (0.25 + 0.45 * strength), color, 0.12 + 0.3 * strength);
          g.strokePoints(this.pieceBuf, false, false, n);
        }
      }
    }

    // Stop the shaft inside the arrowhead so its rounded cap doesn't poke out of the tip.
    const shaftEnd = end - headLength * 0.55;
    // Passing through a portal: the body is cut in two (or more) pieces, one on each side.
    if (this.path.jumps.length > 0) {
      const parts = this.path.pieces(start, shaftEnd);
      if (parts.length > 1) {
        this.drawPieces(g, parts, tip, v, headLength, halfWidth, bodyWidth, color, haloBoost, moving);
        return;
      }
    }
    const n = this.path.sliceInto(start, shaftEnd, this.shaftBuf);
    const shaft = this.shaftBuf;

    // Glow: opaque rings pre-blended with the board colour. Translucent strokes
    // would double up where segments and joints overlap, and a shader glow is
    // too expensive on phones, so this fakes it at no cost. While moving, only
    // the inner ring is drawn: the outer one is invisible at speed.
    style.halo.forEach(([extra, strength], index) => {
      if (moving && index === 0 && style.halo.length > 1) return;
      const haloColor = mixColors(p.well, color, Math.min(1, strength * haloBoost * p.glow));
      const grow = cell * extra;
      this.strokeRounded(g, shaft, n, bodyWidth + grow, haloColor);
      this.fillHead(g, tip, v, headLength + grow * 0.7, halfWidth + grow * 0.55, haloColor, grow * 0.45);
    });

    // Armour: steel plating around the body, until it cracks.
    if (this.armor) this.drawPlating(g, start, shaftEnd - headLength * 0.5, bodyWidth, p);
    this.strokeRounded(g, shaft, n, bodyWidth, color);
    this.fillHead(g, tip, v, headLength, halfWidth, color, 0);
    // A thin bright core line gives the "neon tube" look without extra glow.
    // Energy Arrows get a gold core instead of a white one, while resting.
    const resting = this.color === this.baseColor && !this.activated;
    if (style.coreWidth > 0) this.strokeRounded(g, shaft, n, cell * style.coreWidth, this.data.energy && resting ? p.energy : lighten(color, p.core));
    // Activated arrows are cut into a dashed tube, so they differ from the
    // others by shape as well as by colour (colour-blind players, any theme).
    if (this.activated && this.color === this.baseColor) this.cutDashes(g, start, shaftEnd, bodyWidth, mixColors(p.well, color, 0.2));
    // A small dark socket marks the tail, so an arrowhead pointing straight
    // into the next arrow's tail still reads as two separate arrows.
    if (n > 0) disc(g, shaft[0].x, shaft[0].y, bodyWidth * 0.2, p.well);
    // Energy marker: a gold diamond with a dark rim on the body, kept when the arrow turns red.
    if (this.data.energy && shaftEnd > start) this.drawEnergyMarker(g, this.path.pointAt(start + (shaftEnd - start) * 0.45, this.probeBuf), p.energy, p.well);
    // Core marker: a ringed dot on the body, so the core differs by shape as well as by colour.
    if (this.data.core && shaftEnd > start) this.drawCoreMarker(g, this.path.pointAt(start + (shaftEnd - start) * 0.45, this.probeBuf), color, p.well);
    // Bomb: a dark round bomb with a bright rim and a fuse spark, on the body.
    if (this.data.bomb && shaftEnd > start) this.drawBomb(g, this.path.pointAt(start + (shaftEnd - start) * 0.45, this.probeBuf), p.bomb, p.well);
    // Armour: a steel shield on the body, beside any other marker (behind it on the shaft).
    if (this.armor && shaftEnd > start) {
      const other = this.data.energy || this.data.core || this.data.bomb || this.lock;
      const at = this.path.pointAt(start + (shaftEnd - start) * (other ? 0.15 : 0.45), this.probeBuf);
      this.drawShield(g, at, p.armor, p.well);
      if (this.iceCrack > 0) this.drawIceCracks(g, at, start, shaftEnd, bodyWidth);
    }
    // Twins: two linked rings, light on the pair colour, kept when the arrow turns red.
    if (this.twinPair !== null && shaftEnd > start) {
      this.drawTwinGlyph(g, this.path.pointAt(start + (shaftEnd - start) * 0.45, this.probeBuf), lighten(lockColor(p, this.twinPair), 0.7), p.well);
    }
    // Key or padlock: in the pair's colour, kept when the arrow turns red so the pair stays readable.
    if (this.lock && shaftEnd > start) {
      const at = this.path.pointAt(start + (shaftEnd - start) * 0.45, this.probeBuf);
      // Light on the pair-coloured body, with a dark rim, so the glyph reads on it and on red.
      const glyph = lighten(lockColor(p, this.lock.pair), 0.7);
      if (this.lock.role === 'lock') this.drawPadlock(g, at, glyph, p.well);
      else this.drawKey(g, at, glyph, p.well);
    }
  }

  /**
   * Armour plating: a wide steel band with a dark edge and a bright bevel
   * next to the neon body, cut into plates by dark seams across it every
   * half cell, so an armoured arrow reads as metal at a glance.
   */
  private drawPlating(g: Phaser.GameObjects.Graphics, from: number, to: number, bodyWidth: number, p: CanvasPalette): void {
    // It stops short of the arrowhead (and its rounded end), so the direction stays clear.
    const shaft = this.plateBuf;
    const n = this.path.sliceInto(from, Math.max(from, to - bodyWidth * 1.4), shaft);
    if (n < 2) return;
    const edge = mixColors(p.well, p.armor, 0.4);
    this.strokeRounded(g, shaft, n, bodyWidth * 2.8, edge);
    this.strokeRounded(g, shaft, n, bodyWidth * 2.35, p.armor);
    // Seams: short pieces along the path, as wide as the plating, with flat ends.
    const spacing = this.layout.cellSize * 0.5;
    const seam = Math.max(1, bodyWidth * 0.32);
    g.lineStyle(bodyWidth * 2.4, edge, 1);
    for (let d = from + spacing * 0.75; d + seam < to - spacing * 0.3; d += spacing) {
      const k = this.path.sliceInto(d, d + seam, this.pieceBuf);
      if (k >= 2) g.strokePoints(this.pieceBuf, false, false, k);
    }
    // The bevel: a bright rim right around the body.
    this.strokeRounded(g, shaft, n, bodyWidth * 1.6, lighten(p.armor, 0.5));
  }

  /**
   * Hold to break the ice: white cracks that branch out from the shield and
   * appear along the plating, more and longer as the hold goes on.
   */
  private drawIceCracks(g: Phaser.GameObjects.Graphics, at: Point, from: number, to: number, bodyWidth: number): void {
    const k = this.iceCrack;
    const s = this.glyphSize(this.layout.cellSize * this.layout.style.markerSize * 2.4);
    const lines = 2 + Math.floor(k * 4);
    g.lineStyle(Math.max(1, bodyWidth * 0.28), ICE_COLOR, 0.95);
    for (let i = 0; i < lines; i++) {
      const angle = (i / lines) * Math.PI * 2 + 0.6;
      const length = s * (0.55 + 0.9 * k);
      const bend = i % 2 === 0 ? 0.45 : -0.45;
      g.beginPath();
      g.moveTo(at.x, at.y);
      g.lineTo(at.x + Math.cos(angle) * length * 0.5, at.y + Math.sin(angle) * length * 0.5);
      g.lineTo(at.x + Math.cos(angle + bend) * length, at.y + Math.sin(angle + bend) * length);
      g.strokePath();
    }
    // Along the plating: short zigzags across the body, one more per step.
    const marks = Math.floor(k * 4);
    const span = to - from;
    if (marks === 0 || span <= 0) return;
    for (let i = 0; i < marks; i++) {
      const p = this.path.pointAt(from + span * ((i + 0.5) / marks) * 0.9, this.probeBuf);
      const w = bodyWidth * 1.1;
      g.beginPath();
      g.moveTo(p.x - w, p.y - w * 0.4);
      g.lineTo(p.x - w * 0.2, p.y + w * 0.3);
      g.lineTo(p.x + w * 0.3, p.y - w * 0.3);
      g.lineTo(p.x + w, p.y + w * 0.4);
      g.strokePath();
    }
  }

  /**
   * A shield: a smooth steel shield with an even dark rim, a bright face
   * inset in it (a bevel) and a soft gleam at the top left.
   */
  private drawShield(g: Phaser.GameObjects.Graphics, at: Point, steel: number, rim: number): void {
    const s = this.glyphSize(this.layout.cellSize * this.layout.style.markerSize * 2.4);
    /** The shield grown (or shrunk, negative) by `offset` shield units, moved by (dx, dy). */
    const shape = (offset: number, color: number, scale = 1, dx = 0, dy = 0) => {
      SHIELD.forEach((p, i) => {
        SHIELD_BUF[i].x = at.x + (p.x * scale + p.nx * offset + dx) * s;
        SHIELD_BUF[i].y = at.y + (p.y * scale + p.ny * offset + dy) * s;
      });
      g.fillStyle(color, 1);
      g.fillPoints(SHIELD_BUF, true, true);
    };
    shape(0.11, rim);
    shape(0, steel);
    shape(-0.09, lighten(steel, 0.45));
    shape(-0.09, lighten(steel, 0.2), 0.55, 0.07, 0.12); // the lower right of the face a little darker
    smoothDisc(g, at.x - s * 0.16, at.y - s * 0.2, s * 0.07, lighten(steel, 0.85));
  }

  /** A small diamond on the shaft (behind the head, so the direction stays readable). */
  private drawEnergyMarker(g: Phaser.GameObjects.Graphics, at: Point, color: number, rim: number): void {
    const r = this.layout.cellSize * this.layout.style.markerSize;
    diamond(g, at, r * 1.3, rim, 1);
    diamond(g, at, r, color, 1);
    diamond(g, at, r * 0.35, rim, 0.85);
  }

  /**
   * The Core Arrow announces itself when its level starts: a wide ring in the
   * core colour spreads from its marker. Decoration only.
   */
  pulseCore(): void {
    if (!this.data.core) return;
    const cell = this.layout.cellSize;
    const shaftEnd = this.bodyLength - cell * this.layout.style.headLength * 0.55;
    const at = this.path.pointAt(Math.max(0, shaftEnd) * 0.45, this.probeBuf);
    this.fx.ring(at.x, at.y, palette().coreArrow, cell, 0.2, 2.6, 700);
  }

  /**
   * The core: a small glowing orb on the body (behind the head, so the
   * direction stays readable). A soft halo, a thin bright ring with a dark
   * gap inside it, and a centre that brightens to near white, like a little
   * reactor. Opaque layers pre-blended with the board colour, as the arrow
   * glow is, and round at any zoom (see smoothDisc).
   */
  private drawCoreMarker(g: Phaser.GameObjects.Graphics, at: Point, color: number, well: number): void {
    const p = palette();
    const r = this.glyphSize(this.layout.cellSize * this.layout.style.markerSize * 1.7) * 0.53;
    smoothDisc(g, at.x, at.y, r * 1.75, mixColors(well, color, Math.min(1, 0.2 * p.glow)));
    smoothDisc(g, at.x, at.y, r * 1.38, mixColors(well, color, Math.min(1, 0.42 * p.glow)));
    smoothDisc(g, at.x, at.y, r * 1.12, lighten(color, 0.25));
    smoothDisc(g, at.x, at.y, r * 0.9, well);
    smoothDisc(g, at.x, at.y, r * 0.66, color);
    smoothDisc(g, at.x, at.y, r * 0.46, lighten(color, 0.45));
    smoothDisc(g, at.x, at.y, r * 0.22, lighten(color, 0.85));
  }

  /**
   * A marker's size in world pixels: `natural` (a share of the cell), but
   * never smaller than about 13 CSS px on the fitted board, nor wider than
   * the cell, so keys, padlocks and the core stay readable on dense boards
   * (zooming in only makes them bigger).
   */
  private glyphSize(natural: number): number {
    const floor = 13 * this.layout.pxPerCss;
    return Math.min(this.layout.cellSize * 0.95, Math.max(natural, floor));
  }

  /** Twins: two interlinked rings (a chain link) with a dark rim. */
  private drawTwinGlyph(g: Phaser.GameObjects.Graphics, at: Point, color: number, rim: number): void {
    const s = this.glyphSize(this.layout.cellSize * this.layout.style.markerSize * 2.6);
    const r = s * 0.24;
    const dx = s * 0.17;
    const w = Math.max(1.5, s * 0.11);
    for (const [width, c] of [[w * 2.2, rim], [w, color]] as const) {
      g.lineStyle(width, c, 1);
      g.strokeCircle(at.x - dx, at.y, r);
      g.strokeCircle(at.x + dx, at.y, r);
    }
  }

  /** A bomb: a dark ball with a bright rim, a short fuse and a spark, wider than the body. */
  private drawBomb(g: Phaser.GameObjects.Graphics, at: Point, color: number, well: number): void {
    const s = this.glyphSize(this.layout.cellSize * this.layout.style.markerSize * 2.8);
    const r = s * 0.36;
    const cx = at.x - s * 0.04;
    const cy = at.y + s * 0.06;
    // A warm glow around it, so a bomb is spotted at a glance even on a dense board.
    const p = palette();
    smoothDisc(g, cx, cy, r * 2.1, mixColors(well, color, Math.min(1, 0.22 * p.glow)));
    smoothDisc(g, cx, cy, r * 1.65, mixColors(well, color, Math.min(1, 0.45 * p.glow)));
    smoothDisc(g, cx, cy, r * 1.25, color);
    smoothDisc(g, cx, cy, r, mixColors(well, 0x000000, 0.35));
    smoothDisc(g, cx - r * 0.35, cy - r * 0.35, r * 0.22, lighten(well, 0.35)); // shine
    // Fuse from the top right, ending in a spark.
    const fx = cx + r * 0.75;
    const fy = cy - r * 0.75;
    g.lineStyle(Math.max(1.5, s * 0.08), lighten(color, 0.3), 1);
    g.lineBetween(cx + r * 0.5, cy - r * 0.5, fx, fy);
    smoothDisc(g, fx, fy, s * 0.11, lighten(color, 0.75));
  }

  /** A padlock: a rounded body with a keyhole under a shackle arc, with a dark rim so it reads on any arrow. */
  private drawPadlock(g: Phaser.GameObjects.Graphics, at: Point, color: number, rim: number): void {
    const s = this.glyphSize(this.layout.cellSize * this.layout.style.markerSize * 2);
    const w = s * 0.82;
    const h = s * 0.62;
    const bodyTop = at.y - h * 0.32;
    const shackle = s * 0.26;
    // Shackle: an arch above the body, a dark outline under the coloured line.
    for (const [width, c] of [[s * 0.24, rim], [s * 0.12, color]] as const) {
      g.lineStyle(width, c, 1);
      g.beginPath();
      g.arc(at.x, bodyTop, shackle, Math.PI, 0, false);
      g.strokePath();
    }
    const pad = s * 0.07;
    g.fillStyle(rim, 1);
    g.fillRoundedRect(at.x - w / 2 - pad, bodyTop - pad, w + 2 * pad, h + 2 * pad, s * 0.14);
    g.fillStyle(color, 1);
    g.fillRoundedRect(at.x - w / 2, bodyTop, w, h, s * 0.1);
    smoothDisc(g, at.x, bodyTop + h * 0.42, s * 0.09, rim);
  }

  /** A key: a ring bow on the left, a shaft with two teeth to the right, with a dark rim. */
  private drawKey(g: Phaser.GameObjects.Graphics, at: Point, color: number, rim: number): void {
    const s = this.glyphSize(this.layout.cellSize * this.layout.style.markerSize * 2);
    const bowX = at.x - s * 0.28;
    const shaftY = at.y;
    const x2 = at.x + s * 0.48;
    for (const [extra, c] of [[s * 0.07, rim], [0, color]] as const) {
      g.fillStyle(c, 1);
      g.fillRect(bowX, shaftY - s * 0.07 - extra, x2 - bowX + extra, s * 0.14 + 2 * extra);
      g.fillRect(x2 - s * 0.12 - extra, shaftY, s * 0.12 + 2 * extra, s * 0.24 + extra);
      g.fillRect(x2 - s * 0.34 - extra, shaftY, s * 0.1 + 2 * extra, s * 0.18 + extra);
      smoothDisc(g, bowX, shaftY, s * 0.27 + extra, c);
    }
    smoothDisc(g, bowX, shaftY, s * 0.12, rim);
  }

  /** Short gaps across the body at regular spacing along the shaft (between path distances `from` and `to`). */
  private cutDashes(g: Phaser.GameObjects.Graphics, from: number, to: number, bodyWidth: number, color: number): void {
    const cell = this.layout.cellSize;
    const gap = cell * this.layout.style.activatedGap;
    const spacing = cell * this.layout.style.activatedSpacing;
    g.lineStyle(bodyWidth * 1.08, color, 1);
    for (let d = from + spacing * 0.6; d + gap < to; d += spacing) {
      if (this.path.jumps.length > 0 && this.path.pieces(d, d + gap).length > 1) continue;
      const n = this.path.sliceInto(d, d + gap, this.pieceBuf);
      if (n >= 2) g.strokePoints(this.pieceBuf, false, false, n);
    }
  }

  /**
   * Arrowhead with a shallow notch at the back, which reads as an arrow even
   * at small sizes. `forward` pushes the tip ahead (used for the halo).
   */
  private fillHead(
    g: Phaser.GameObjects.Graphics,
    tip: Point,
    v: { dRow: number; dCol: number },
    length: number,
    halfWidth: number,
    color: number,
    forward: number,
  ): void {
    const tx = tip.x + v.dCol * forward;
    const ty = tip.y + v.dRow * forward;
    const baseX = tx - v.dCol * length;
    const baseY = ty - v.dRow * length;
    const notchX = baseX + v.dCol * length * this.layout.style.headNotch;
    const notchY = baseY + v.dRow * length * this.layout.style.headNotch;
    // Two triangles (tip–left–notch, tip–notch–right): no polygon triangulation per frame.
    g.fillStyle(color, 1);
    g.fillTriangle(tx, ty, baseX - v.dRow * halfWidth, baseY + v.dCol * halfWidth, notchX, notchY);
    g.fillTriangle(tx, ty, notchX, notchY, baseX + v.dRow * halfWidth, baseY - v.dCol * halfWidth);
  }

  /** The last portal jump at or before path distance `d` (0 if none). */
  private lastJumpBefore(d: number): number {
    let last = 0;
    for (const j of this.path.jumps) if (j <= d) last = j + 1e-6;
    return last;
  }

  /**
   * An arrow halfway through a portal: each piece of its body (halo, body
   * and core line) on its own side, then the head. Markers are left out for
   * this short moment.
   */
  private drawPieces(
    g: Phaser.GameObjects.Graphics,
    parts: readonly [number, number][],
    tip: Point,
    v: { readonly dRow: number; readonly dCol: number },
    headLength: number,
    halfWidth: number,
    bodyWidth: number,
    color: number,
    haloBoost: number,
    moving: boolean,
  ): void {
    const p = palette();
    const cell = this.layout.cellSize;
    const style = this.layout.style;
    for (const [from, to] of parts) {
      const n = this.path.sliceInto(from, to, this.shaftBuf);
      if (n < 2) continue;
      style.halo.forEach(([extra, strength], index) => {
        if (moving && index === 0 && style.halo.length > 1) return;
        this.strokeRounded(g, this.shaftBuf, n, bodyWidth + cell * extra, mixColors(p.well, color, Math.min(1, strength * haloBoost * p.glow)));
      });
      this.strokeRounded(g, this.shaftBuf, n, bodyWidth, color);
      if (style.coreWidth > 0) this.strokeRounded(g, this.shaftBuf, n, cell * style.coreWidth, lighten(color, p.core));
    }
    this.fillHead(g, tip, v, headLength, halfWidth, color, 0);
  }

  /**
   * Thick polyline with round ends: one joined stroke (Phaser bridges the
   * small angles between the arc segments) plus a disc at each end. Drawing a
   * filled circle at every vertex, as before, made Phaser rebuild thousands
   * of triangles per arrow every frame.
   */
  private strokeRounded(g: Phaser.GameObjects.Graphics, points: readonly Point[], count: number, width: number, color: number): void {
    if (count < 2) return;
    g.lineStyle(width, color, 1);
    g.strokePoints(points as Phaser.Types.Math.Vector2Like[], false, false, count);
    disc(g, points[0].x, points[0].y, width / 2, color);
    disc(g, points[count - 1].x, points[count - 1].y, width / 2, color);
  }
}

/**
 * Replaces each right-angle turn of a cell-centre path with a quarter circle
 * of radius `r`, so bent arrows read as one smooth tube.
 */
function roundCorners(points: readonly Point[], r: number): Point[] {
  if (points.length < 3) return [...points];
  const steps = Math.min(MAX_CORNER_STEPS, Math.max(CORNER_STEPS, Math.ceil((r * Math.PI) / 2 / CORNER_STEP_PX)));
  const out: Point[] = [points[0]];
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const at = points[i];
    const next = points[i + 1];
    const inX = Math.sign(at.x - prev.x);
    const inY = Math.sign(at.y - prev.y);
    const outX = Math.sign(next.x - at.x);
    const outY = Math.sign(next.y - at.y);
    if (inX === outX && inY === outY) {
      out.push(at); // straight through: keep the vertex
      continue;
    }
    // Arc from (at - in·r) to (at + out·r) around centre (at - in·r + out·r).
    const cx = at.x - inX * r + outX * r;
    const cy = at.y - inY * r + outY * r;
    for (let s = 0; s <= steps; s++) {
      const theta = (s / steps) * (Math.PI / 2);
      out.push({
        x: cx - outX * r * Math.cos(theta) + inX * r * Math.sin(theta),
        y: cy - outY * r * Math.cos(theta) + inY * r * Math.sin(theta),
      });
    }
  }
  out.push(points[points.length - 1]);
  return out;
}

/** A filled disc as a triangle fan (cheaper than Graphics.fillCircle, which tessellates 100 segments). */
/**
 * A filled circle whose number of sides grows with its size on screen (about
 * one side per 2.5 px of edge, 20 to 72), so a large one never shows flat
 * sides. For the few big round shapes; small dots use the cheaper `disc`.
 */
function smoothDisc(g: Phaser.GameObjects.Graphics, x: number, y: number, r: number, color: number): void {
  const steps = Math.min(72, Math.max(20, Math.ceil((2 * Math.PI * r) / 2.5)));
  g.fillStyle(color, 1);
  let px = x + r;
  let py = y;
  for (let i = 1; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const nx = x + Math.cos(a) * r;
    const ny = y + Math.sin(a) * r;
    g.fillTriangle(x, y, px, py, nx, ny);
    px = nx;
    py = ny;
  }
}

function disc(g: Phaser.GameObjects.Graphics, x: number, y: number, r: number, color: number): void {
  g.fillStyle(color, 1);
  for (let i = 0; i < DISC_STEPS; i++) {
    g.fillTriangle(x, y, x + DISC_COS[i] * r, y + DISC_SIN[i] * r, x + DISC_COS[i + 1] * r, y + DISC_SIN[i + 1] * r);
  }
}

/** A filled diamond (two triangles). */
function diamond(g: Phaser.GameObjects.Graphics, at: Point, size: number, color: number, alpha: number): void {
  g.fillStyle(color, alpha);
  g.fillTriangle(at.x, at.y - size, at.x + size, at.y, at.x - size, at.y);
  g.fillTriangle(at.x - size, at.y, at.x + size, at.y, at.x, at.y + size);
}

function clampToRect(p: Point, rect: Phaser.Geom.Rectangle): Point {
  return {
    x: Phaser.Math.Clamp(p.x, rect.left, rect.right),
    y: Phaser.Math.Clamp(p.y, rect.top, rect.bottom),
  };
}

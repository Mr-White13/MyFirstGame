import Phaser from 'phaser';
import type { Fixture } from '../core/types';
import type { BoardLayout } from './layout';
import { decorationScale, reducedMotion } from './motion';
import { lighten, lockColor, mixColors, palette } from './theme';
import { unitCircle } from './unitCircle';

const WIN_WAVE_MS = 650;

/** Unit octagon: a dot of a few pixels looks round, and costs 8 triangles instead of fillCircle's 100. */
const { cos: OCT_COS, sin: OCT_SIN } = unitCircle(8);

function dot8(g: Phaser.GameObjects.Graphics, x: number, y: number, r: number): void {
  for (let i = 0; i < 8; i++) g.fillTriangle(x, y, x + OCT_COS[i] * r, y + OCT_SIN[i] * r, x + OCT_COS[i + 1] * r, y + OCT_SIN[i + 1] * r);
}
const FAIL_WAVE_MS = 450;
/** Walls and mirrors appearing when a level starts: the whole sweep, centre first. */
const FIXTURE_INTRO_MS = 1100;
/** Share of the sweep spent waiting for the farthest piece; each piece then takes the rest to settle. */
const FIXTURE_SPREAD = 0.55;

/** Ease-out with a small overshoot: the piece snaps into place. */
function easeOutBack(t: number): number {
  const c = 1.70158;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
}

/**
 * Draws the board: borderless, just a subtle dot at every cell on the page
 * background (on a shaped board, only the cells inside its outline: see
 * setOutline). The grid's logical edges (collisions, exits, hit testing) are
 * unchanged; only the frame, the recessed well and the grid lines are gone.
 * Also plays the board's entrance, the level-complete wave and the failure wave.
 *
 * The graphics are drawn around the board's centre and positioned there, so
 * the entrance can scale the whole board without redrawing it.
 */
export class BoardRenderer {
  private readonly graphics: Phaser.GameObjects.Graphics;
  private layout?: BoardLayout;
  private won = false;
  /** Set when the level is lost: the dots turn red. */
  private failed = false;
  /** 0..1 progress of the win (outwards) or failure (inwards) wave; 1 = finished. */
  private wave = 1;
  private waveTween?: Phaser.Tweens.Tween;
  /** Cells that show a dot ("row,col"), or null for every cell. */
  private outline: ReadonlySet<string> | null = null;
  /** Walls and mirrors, drawn over the dots (Levels 321+). */
  private fixtures: readonly Fixture[] = [];
  /** Walls and mirrors live on their own layer (over the dots), so their entrance redraws only them. */
  private readonly fixtureGraphics: Phaser.GameObjects.Graphics;
  /** 0..1 progress of the fixtures' entrance; 1 = in place. */
  private fixtureIntro = 1;
  private fixtureTween?: Phaser.Tweens.Tween;

  constructor(private readonly scene: Phaser.Scene) {
    this.graphics = scene.add.graphics().setDepth(0);
    this.fixtureGraphics = scene.add.graphics().setDepth(0);
  }

  setLayout(layout: BoardLayout): void {
    this.layout = layout;
    this.stopEffects();
    this.graphics.setScale(1).setAlpha(1);
    this.draw();
  }

  /** Dots only on these cells ("row,col"), for a shaped board; null for all. Applied on the next draw. */
  setOutline(cells: ReadonlySet<string> | null): void {
    this.outline = cells;
  }

  /** The level's walls and mirrors (none on most levels). Applied on the next draw. */
  setFixtures(fixtures: readonly Fixture[]): void {
    this.fixtures = fixtures;
  }

  /** Quick fade and settle when a level starts; never blocks input. */
  playEntrance(): void {
    this.playFixtureIntro();
    if (reducedMotion()) return;
    this.scene.tweens.killTweensOf(this.graphics);
    this.graphics.setAlpha(0).setScale(0.97);
    this.scene.tweens.add({ targets: this.graphics, alpha: 1, scale: 1, duration: 260, ease: 'Cubic.easeOut' });
  }

  /** Celebrates the cleared board: a green wave travels outwards across the dots, which stay green. */
  playWin(): void {
    if (!this.layout) return;
    this.won = true;
    this.stopEffects();
    this.runWave(WIN_WAVE_MS, 'Sine.easeOut');
  }

  /** Out of lives: a red wave contracts inwards across the dots, which stay red. */
  playFailure(): void {
    if (!this.layout) return;
    this.failed = true;
    this.stopEffects();
    this.runWave(FAIL_WAVE_MS, 'Cubic.easeOut');
  }

  /** Redraws in the active theme's colours, keeping the current state (playing, won or failed). */
  refreshTheme(): void {
    this.draw();
  }

  /** Back to the normal look, cancelling any running win or failure effect. */
  reset(): void {
    this.won = false;
    this.failed = false;
    this.stopEffects();
    this.draw();
  }

  destroy(): void {
    this.stopEffects();
    this.fixtureTween?.remove();
    this.graphics.destroy();
    this.fixtureGraphics.destroy();
  }

  /**
   * The walls and mirrors arrive one after another, from the board's centre
   * outwards: each mirror spins into its slope while its bar grows, with a
   * bright flash as it lands; each wall rises from a small square. Decoration
   * only (the rules never wait for it); skipped with reduced motion.
   */
  private playFixtureIntro(): void {
    this.fixtureTween?.remove();
    this.fixtureTween = undefined;
    this.fixtureIntro = 1;
    if (this.fixtures.length === 0 || reducedMotion() || decorationScale() === 0) {
      this.drawFixtures();
      return;
    }
    this.fixtureIntro = 0;
    this.drawFixtures();
    this.fixtureTween = this.scene.tweens.addCounter({
      from: 0,
      to: 1,
      duration: FIXTURE_INTRO_MS,
      onUpdate: (tween) => {
        this.fixtureIntro = tween.getValue() ?? 1;
        this.drawFixtures();
      },
      onComplete: () => {
        this.fixtureIntro = 1;
        this.fixtureTween = undefined;
        this.drawFixtures();
      },
    });
  }

  private runWave(duration: number, ease: string): void {
    // The wave is decoration; the coloured dots alone say how the level ended.
    if (decorationScale() === 0) {
      this.draw();
      return;
    }
    this.waveTween = this.scene.tweens.addCounter({
      from: 0,
      to: 1,
      duration,
      ease,
      onUpdate: (tween) => {
        this.wave = tween.getValue() ?? 1;
        this.draw();
      },
    });
  }

  private stopEffects(): void {
    this.waveTween?.remove();
    this.waveTween = undefined;
    this.wave = 1;
  }

  private draw(): void {
    const l = this.layout;
    if (!l) return;
    const g = this.graphics.clear();
    g.setPosition(l.x + l.width / 2, l.y + l.height / 2);
    const p = palette();
    const left = -l.width / 2 + l.padding;
    const top = -l.height / 2 + l.padding;
    const ended = this.won || this.failed;
    const accent = this.won ? p.success : p.error;

    // One dot per cell centre. While a wave runs, dots brighten as its front passes:
    // outwards from the centre on a win, inwards from the corners on a failure.
    const maxDistance = Math.hypot(l.cols / 2, l.rows / 2);
    const progress = this.won ? this.wave : 1 - this.wave;
    const front = progress * (maxDistance + 1.5);
    const dot = Math.max(1, l.cellSize * 0.045);
    for (let r = 0; r < l.rows; r++) {
      for (let c = 0; c < l.cols; c++) {
        if (this.outline && !this.outline.has(`${r},${c}`)) continue;
        let alpha = p.dotAlpha;
        let size = dot;
        let color = p.dots;
        if (ended) {
          const d = Math.hypot(c + 0.5 - l.cols / 2, r + 0.5 - l.rows / 2);
          const band = this.wave < 1 ? 1 - Math.min(1, Math.abs(front - d) / 1.5) : 0; // 1 at the wave front
          color = accent;
          alpha = 0.3 + 0.6 * band;
          size = dot * (1 + 1.6 * band);
        }
        g.fillStyle(color, alpha);
        dot8(g, left + (c + 0.5) * l.cellSize, top + (r + 0.5) * l.cellSize, size);
      }
    }
    this.drawFixtures();
  }

  /** The pair number of the portal on `cell`: pairs are numbered in the order they first appear. */
  private portalPair(cell: { row: number; col: number }): number {
    const firsts: { row: number; col: number }[][] = [];
    for (const f of this.fixtures) {
      if (f.kind !== 'portal') continue;
      if (!firsts.some((pair) => pair.some((c) => c.row === f.cell.row && c.col === f.cell.col))) firsts.push([f.cell, f.to]);
    }
    return Math.max(0, firsts.findIndex((pair) => pair.some((c) => c.row === cell.row && c.col === cell.col)));
  }

  /**
   * Walls: a solid block with a bright rim. Mirrors: a bright diagonal bar
   * corner to corner (its slope is the way it turns arrows) over a soft glow.
   * Both in the theme's fixture colour, which no arrow uses. Portals: a ring
   * in their pair's colour. During the
   * entrance (fixtureIntro < 1) each piece is drawn at its own progress.
   */
  private drawFixtures(): void {
    const l = this.layout;
    const g = this.fixtureGraphics.clear();
    if (!l || this.fixtures.length === 0) return;
    g.setPosition(l.x + l.width / 2, l.y + l.height / 2);
    const p = palette();
    const cell = l.cellSize;
    const left = -l.width / 2 + l.padding;
    const top = -l.height / 2 + l.padding;
    const maxDistance = Math.max(1, Math.hypot(l.cols / 2, l.rows / 2));
    for (const f of this.fixtures) {
      const cx = left + (f.cell.col + 0.5) * cell;
      const cy = top + (f.cell.row + 0.5) * cell;
      // This piece's own progress: later the farther it is from the centre.
      const delay = (Math.hypot(f.cell.col + 0.5 - l.cols / 2, f.cell.row + 0.5 - l.rows / 2) / maxDistance) * FIXTURE_SPREAD;
      const t = this.fixtureIntro >= 1 ? 1 : Math.min(1, Math.max(0, (this.fixtureIntro - delay) / (1 - FIXTURE_SPREAD)));
      if (t <= 0) continue;
      const grow = easeOutBack(t);
      const flash = t < 1 ? Math.sin(t * Math.PI) : 0; // brightest halfway in
      const color = flash > 0 ? mixColors(p.fixture, lighten(p.fixture, 0.85), flash) : p.fixture;
      if (f.kind === 'wall') {
        const half = (cell / 2 - cell * 0.14) * grow;
        g.fillStyle(mixColors(p.well, p.fixture, 0.22), Math.min(1, t * 2));
        g.fillRect(cx - half, cy - half, half * 2, half * 2);
        g.lineStyle(Math.max(1, cell * (0.06 + 0.06 * flash)), color, 0.85);
        g.strokeRect(cx - half, cy - half, half * 2, half * 2);
        continue;
      }
      if (f.kind === 'portal') {
        // A glowing ring in its pair's colour around a dark well, with a bright dot
        // inside, so both ends of a pair are matched at a glance.
        const pair = lockColor(p, this.portalPair(f.cell));
        const ring = (cell / 2 - cell * 0.12) * grow;
        g.fillStyle(mixColors(p.well, pair, Math.min(1, 0.3 * p.glow)), 1);
        g.fillCircle(cx, cy, ring + cell * 0.08);
        g.fillStyle(p.well, 1);
        g.fillCircle(cx, cy, ring);
        g.lineStyle(Math.max(1.5, cell * (0.09 + 0.06 * flash)), flash > 0 ? mixColors(pair, lighten(pair, 0.85), flash) : pair, 1);
        g.strokeCircle(cx, cy, ring);
        g.lineStyle(Math.max(1, cell * 0.05), mixColors(p.well, pair, 0.6), 1);
        g.strokeCircle(cx, cy, ring * 0.58);
        g.fillStyle(lighten(pair, 0.5), 1);
        g.fillCircle(cx, cy, Math.max(1, cell * 0.07 * grow));
        continue;
      }
      // The bar from corner to corner, spun half a turn at the start and growing from the centre.
      const half = (cell / 2 - cell * 0.16) * Math.SQRT2 * grow;
      const angle = (f.slope === '/' ? -Math.PI / 4 : Math.PI / 4) + (1 - t) * Math.PI;
      const dx = Math.cos(angle) * half;
      const dy = Math.sin(angle) * half;
      g.lineStyle(Math.max(2, cell * (0.24 + 0.2 * flash)), mixColors(p.well, color, Math.min(1, (0.25 + 0.35 * flash) * p.glow)), 1);
      g.lineBetween(cx - dx, cy - dy, cx + dx, cy + dy);
      g.lineStyle(Math.max(1.5, cell * 0.1), color, 1);
      g.lineBetween(cx - dx, cy - dy, cx + dx, cy + dy);
    }
  }
}

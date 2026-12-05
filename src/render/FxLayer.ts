import Phaser from 'phaser';
import { decorationScale } from './motion';
import { unitCircle } from './unitCircle';

interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  color: number;
}

/** A filled disc that grows, drifts and fades: explosion flashes and smoke puffs. */
interface Blob {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  from: number;
  to: number;
  alpha: number;
  color: number;
  /** Drawn behind the other discs (smoke behind the fireball). */
  back: boolean;
  /** A jagged starburst instead of a round disc (the fire of an explosion); `spin` turns its points. */
  spiky: boolean;
  spin: number;
}

interface Ring {
  active: boolean;
  x: number;
  y: number;
  age: number;
  life: number;
  from: number;
  to: number;
  width: number;
  color: number;
}

const MAX_PARTICLES = 128;
const MAX_RINGS = 12;
const MAX_BLOBS = 24;
/** Back discs (smoke) first, then the rest. A constant, so drawing allocates nothing. */
const BLOB_PASSES = [true, false] as const;
/** Velocity kept per second (exponential drag), so sparks ease out instead of flying away. */
const DRAG_PER_SECOND = 0.04;
/** Sparks are tiny: an octagon fan reads as round (Graphics.fillCircle would build 100 segments each frame). */
const SPARK_STEPS = 8;
const { cos: UNIT_COS, sin: UNIT_SIN } = unitCircle(SPARK_STEPS);
/** Rings: a 32-sided polyline into a reused point buffer. */
const RING_STEPS = 32;
const { cos: RING_COS, sin: RING_SIN } = unitCircle(RING_STEPS);

/**
 * Short-lived sparks and rings drawn on a single Graphics object.
 *
 * Everything comes from fixed-size pools, so effects never allocate during
 * play. The layer only redraws while something is alive; when idle it costs
 * nothing per frame.
 */
export class FxLayer {
  private readonly graphics: Phaser.GameObjects.Graphics;
  private readonly ringPoints = Array.from({ length: RING_STEPS + 1 }, () => ({ x: 0, y: 0 }));
  private readonly particles: Particle[] = Array.from({ length: MAX_PARTICLES }, () => ({
    active: false, x: 0, y: 0, vx: 0, vy: 0, age: 0, life: 1, size: 1, color: 0,
  }));
  private readonly rings: Ring[] = Array.from({ length: MAX_RINGS }, () => ({
    active: false, x: 0, y: 0, age: 0, life: 1, from: 0, to: 0, width: 1, color: 0,
  }));
  private readonly blobs: Blob[] = Array.from({ length: MAX_BLOBS }, () => ({
    active: false, x: 0, y: 0, vx: 0, vy: 0, age: 0, life: 1, from: 0, to: 0, alpha: 1, color: 0, back: false, spiky: false, spin: 0,
  }));
  private alive = 0;

  constructor(scene: Phaser.Scene, depth: number) {
    this.graphics = scene.add.graphics().setDepth(depth);
  }

  /**
   * A cone of sparks around direction (dx, dy). `scale` is the cell size, so
   * effects look the same on every board size. The effects setting scales
   * the number of sparks (none with reduced motion or effects off).
   */
  burst(x: number, y: number, dx: number, dy: number, color: number, scale: number, count = 8, spread = 0.75): void {
    const amount = decorationScale();
    if (amount === 0) return;
    count = Math.max(1, Math.round(count * amount));
    const base = Math.atan2(dy, dx);
    for (let i = 0; i < count; i++) {
      const p = this.particles.find((q) => !q.active);
      if (!p) return;
      const angle = base + (Math.random() - 0.5) * 2 * spread;
      const speed = scale * (3 + Math.random() * 5); // cells per second
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      p.age = 0;
      p.life = 220 + Math.random() * 180;
      p.size = scale * (0.035 + Math.random() * 0.04);
      p.color = color;
      this.alive++;
    }
  }

  /** An expanding, fading outline ring. `width` is in cells. */
  ring(x: number, y: number, color: number, scale: number, from = 0.15, to = 0.55, life = 280, width = 0.05): void {
    if (decorationScale() === 0) return;
    const r = this.rings.find((q) => !q.active);
    if (!r) return;
    r.active = true;
    r.x = x;
    r.y = y;
    r.age = 0;
    r.life = life;
    r.from = from * scale;
    r.to = to * scale;
    r.width = Math.max(1, scale * width);
    r.color = color;
    this.alive++;
  }

  /** A filled disc growing from `from` to `to` cells and fading out, drifting at (vx, vy) cells per second. */
  blob(x: number, y: number, color: number, scale: number, from: number, to: number, life: number, alpha = 1, vx = 0, vy = 0, delay = 0, back = false, spiky = false): void {
    if (decorationScale() === 0) return;
    const b = this.blobs.find((q) => !q.active);
    if (!b) return;
    b.active = true;
    b.x = x;
    b.y = y;
    b.vx = vx * scale;
    b.vy = vy * scale;
    b.age = -delay; // waits `delay` ms before it shows
    b.life = life;
    b.from = from * scale;
    b.to = to * scale;
    b.alpha = alpha;
    b.color = color;
    b.back = back;
    b.spiky = spiky;
    b.spin = Math.random() * Math.PI * 2;
    this.alive++;
  }

  /**
   * A bomb going off: a white-hot flash inside an orange fireball, a thick
   * shockwave, a second fast ring, sparks flying out in fire colours and
   * a few smoke puffs drifting away. `scale` is the cell size.
   */
  explosion(x: number, y: number, scale: number, fire: number, hot: number, smoke: number): void {
    const amount = decorationScale();
    if (amount === 0) return;
    this.blob(x, y, fire, scale, 0.5, 2, 420, 0.8, 0, 0, 0, false, true);
    this.blob(x, y, hot, scale, 0.3, 1.25, 260, 0.95, 0, 0, 0, false, true);
    this.blob(x, y, 0xffffff, scale, 0.15, 0.6, 140, 1);
    this.ring(x, y, fire, scale, 0.4, 3.2, 560, 0.16);
    this.ring(x, y, hot, scale, 0.2, 2, 360, 0.08);
    const puffs = Math.max(2, Math.round(6 * amount));
    for (let i = 0; i < puffs; i++) {
      const angle = (i / puffs) * Math.PI * 2 + Math.random() * 0.6;
      const speed = 0.8 + Math.random() * 0.8;
      this.blob(x, y, smoke, scale, 0.3, 0.9 + Math.random() * 0.4, 700 + Math.random() * 250, 0.45, Math.cos(angle) * speed, Math.sin(angle) * speed, 90, true);
    }
    const sparks = Math.max(4, Math.round(26 * amount));
    for (let i = 0; i < sparks; i++) {
      const p = this.particles.find((q) => !q.active);
      if (!p) return;
      const angle = Math.random() * Math.PI * 2;
      const speed = scale * (6 + Math.random() * 10);
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      p.age = 0;
      p.life = 320 + Math.random() * 360;
      p.size = scale * (0.04 + Math.random() * 0.06);
      p.color = i % 3 === 0 ? hot : i % 3 === 1 ? fire : 0xfff3c4;
      this.alive++;
    }
  }

  /** Advances and redraws. Call from the scene's update(); returns immediately when idle. */
  update(deltaMs: number): void {
    if (this.alive === 0) return;
    const dt = Math.min(deltaMs, 50) / 1000; // clamp so a stalled frame doesn't teleport sparks
    const drag = Math.pow(DRAG_PER_SECOND, dt);
    const g = this.graphics.clear();

    // Smoke, then flashes, so sparks and rings stay on top of them.
    for (const pass of BLOB_PASSES) for (const b of this.blobs) {
      if (!b.active || b.back !== pass) continue;
      b.age += deltaMs;
      if (b.age < 0) continue; // still waiting for its turn
      if (b.age >= b.life) {
        b.active = false;
        this.alive--;
        continue;
      }
      const t = b.age / b.life;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      const radius = b.from + (b.to - b.from) * (1 - (1 - t) * (1 - t));
      g.fillStyle(b.color, b.alpha * (1 - t) * (1 - t));
      const cos = Math.cos(b.spin);
      const sin = Math.sin(b.spin);
      for (let k = 0; k <= RING_STEPS; k++) {
        // Spiky: every other point pulled in, a 16-point star.
        const r = b.spiky && k % 2 === 1 ? radius * 0.62 : radius;
        const ux = RING_COS[k] * cos - RING_SIN[k] * sin;
        const uy = RING_SIN[k] * cos + RING_COS[k] * sin;
        this.ringPoints[k].x = b.x + ux * r;
        this.ringPoints[k].y = b.y + uy * r;
      }
      g.fillPoints(this.ringPoints, true, true);
    }

    for (const p of this.particles) {
      if (!p.active) continue;
      p.age += deltaMs;
      if (p.age >= p.life) {
        p.active = false;
        this.alive--;
        continue;
      }
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const t = p.age / p.life;
      g.fillStyle(p.color, 1 - t * t);
      const size = p.size * (1 - 0.5 * t);
      for (let k = 0; k < SPARK_STEPS; k++) {
        g.fillTriangle(p.x, p.y, p.x + UNIT_COS[k] * size, p.y + UNIT_SIN[k] * size, p.x + UNIT_COS[k + 1] * size, p.y + UNIT_SIN[k + 1] * size);
      }
    }

    for (const r of this.rings) {
      if (!r.active) continue;
      r.age += deltaMs;
      if (r.age >= r.life) {
        r.active = false;
        this.alive--;
        continue;
      }
      const t = r.age / r.life;
      const eased = 1 - (1 - t) * (1 - t);
      g.lineStyle(r.width * (1 - 0.5 * t), r.color, 0.8 * (1 - t));
      const radius = r.from + (r.to - r.from) * eased;
      for (let k = 0; k <= RING_STEPS; k++) {
        this.ringPoints[k].x = r.x + RING_COS[k] * radius;
        this.ringPoints[k].y = r.y + RING_SIN[k] * radius;
      }
      g.strokePoints(this.ringPoints, false, false, RING_STEPS + 1);
    }

    if (this.alive === 0) g.clear();
  }

  /** Drops every effect at once (restart, level change, resize). */
  clear(): void {
    this.particles.forEach((p) => (p.active = false));
    this.rings.forEach((r) => (r.active = false));
    this.blobs.forEach((b) => (b.active = false));
    this.alive = 0;
    this.graphics.clear();
  }

  destroy(): void {
    this.graphics.destroy();
  }
}

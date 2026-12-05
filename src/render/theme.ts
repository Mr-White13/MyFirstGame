/** A theme that can actually be drawn (`system` resolves to one of these first). */
export type ThemeId = 'dark' | 'light' | 'colorful';

/**
 * Semantic colours for the Phaser board, one set per theme. CSS has the
 * matching custom properties in style.css (`:root` and `[data-theme=…]`).
 * Rules never depend on these: a theme only changes how the board looks.
 */
export interface CanvasPalette {
  readonly id: ThemeId;
  /** Page colour behind the board (matches --bg in style.css). */
  readonly background: number;
  /**
   * What the arrows are drawn on: the board is borderless, so this is the
   * page colour too. Arrow halos blend into it and tail sockets are filled with it.
   */
  readonly well: number;
  /** Cell dots marking the grid positions, with their opacity. */
  readonly dots: number;
  readonly dotAlpha: number;
  /**
   * Resting arrow colours. One colour = every arrow alike; several = each
   * arrow takes the next one in level order, so neighbours stay distinct.
   */
  readonly arrows: readonly number[];
  /** Activated arrows, collisions and failure. Reserved: no resting arrow uses it. */
  readonly error: number;
  /** The arrow in the way when a tap is blocked. */
  readonly warning: number;
  /** Leaving arrows and the cleared board. */
  readonly success: number;
  /** Chain-reaction releases. */
  readonly chain: number;
  /** Energy Arrows' gold accent (core line and marker). Never red. */
  readonly energy: number;
  /** The Core Arrow's colour (Levels 301+): differs from every resting arrow, red and gold. */
  readonly coreArrow: number;
  /** Walls and mirrors (Levels 321+): a cool, quiet tone that never reads as an arrow. */
  readonly fixture: number;
  /**
   * Key/lock pair colours (Levels 341+): a key and the padlock it opens share
   * one, the next pair takes the next. Never red, gold, magenta or the arrow colour.
   */
  readonly lockColors: readonly number[];
  /** Bombs (Levels 361+): the fuse spark, the bomb's rim and its explosion. */
  readonly bomb: number;
  /** Armoured arrows: the steel of their plating and shield (never an arrow colour). */
  readonly armor: number;
  /** Strength of the halo around arrows (1 = the original neon). */
  readonly glow: number;
  /** How far the arrow's core line is lightened towards white (the "neon tube"). */
  readonly core: number;
}

/** Dark Neon: the original NEON ESCAPE look. */
const DARK: CanvasPalette = {
  id: 'dark',
  background: 0x101522,
  well: 0x101522,
  dots: 0x9ba8bc,
  dotAlpha: 0.24,
  arrows: [0x27ddf5],
  error: 0xff526b,
  warning: 0xff9f43,
  success: 0x48f5a5,
  chain: 0xa855f7,
  energy: 0xffd23f,
  coreArrow: 0xff5ce1,
  fixture: 0xc9d4e8,
  lockColors: [0xffc233, 0x8dff6a, 0xb68cff, 0xf2f5ff],
  bomb: 0xff8a3d,
  armor: 0xa3b3c9,
  glow: 1,
  core: 0.5,
};

/** Light: daytime board with darker dots, deep high-contrast arrows and little glow. */
const LIGHT: CanvasPalette = {
  id: 'light',
  background: 0xe9eef6,
  well: 0xe9eef6,
  dots: 0x4a5568,
  dotAlpha: 0.32,
  arrows: [0x0a7f96],
  error: 0xd42a46,
  warning: 0xc25e00,
  success: 0x0d8a55,
  chain: 0x7c3aed,
  energy: 0xa86f00,
  coreArrow: 0xc0168f,
  fixture: 0x4a5568,
  lockColors: [0xa86a00, 0x2e8f1f, 0x6d3bd1, 0x2b3445],
  bomb: 0xd25400,
  armor: 0x7f8ea4,
  glow: 0.55,
  core: 0.32,
};

/**
 * Colourful: the dark board with a coordinated neon palette, one colour per
 * arrow. Red stays reserved for activated arrows; warning is a bright amber
 * so the arrow in the way still flashes visibly over orange arrows.
 */
const COLORFUL: CanvasPalette = {
  id: 'colorful',
  background: 0x130f26,
  well: 0x130f26,
  dots: 0xa9a3c9,
  dotAlpha: 0.26,
  // cyan, violet, orange, green, pink, blue: neighbours in this order differ in hue by a lot
  arrows: [0x27ddf5, 0xb57bff, 0xff9f43, 0x5cf28c, 0xff6fcf, 0x5b8cff],
  error: 0xff3b55,
  warning: 0xffe066,
  success: 0x48f5a5,
  chain: 0xd38bff,
  energy: 0xffd23f,
  // white: magenta would sit among the pink resting arrows of this theme
  coreArrow: 0xffffff,
  fixture: 0xd9d3ff,
  lockColors: [0xffc233, 0x8dff6a, 0xb68cff, 0xf2f5ff],
  bomb: 0xff8a3d,
  armor: 0xb2acd6,
  glow: 1,
  core: 0.5,
};

export const PALETTES: Readonly<Record<ThemeId, CanvasPalette>> = { dark: DARK, light: LIGHT, colorful: COLORFUL };

let active: CanvasPalette = DARK;

/** The palette the board is drawn with right now. */
export function palette(): CanvasPalette {
  return active;
}

/** Switches the board's palette. Views redraw themselves when told to (see GameScene.refreshTheme). */
export function setPalette(id: ThemeId): void {
  active = PALETTES[id];
}

/** Colour of key/lock pair `pair` (0, 1, 2… in the level's key order). */
export function lockColor(p: CanvasPalette, pair: number): number {
  return p.lockColors[pair % p.lockColors.length];
}

/** Resting colour of the arrow at `index` in level order. */
export function arrowColor(p: CanvasPalette, index: number): number {
  return p.arrows[((index % p.arrows.length) + p.arrows.length) % p.arrows.length];
}

/** Linear blend from colour `a` to colour `b` by `t` (0..1). */
export function mixColors(a: number, b: number, t: number): number {
  const channel = (shift: number) => {
    const ca = (a >> shift) & 0xff;
    const cb = (b >> shift) & 0xff;
    return Math.round(ca + (cb - ca) * t) << shift;
  };
  return channel(16) | channel(8) | channel(0);
}

/** Mixes a colour towards white by `amount` (0..1). */
export function lighten(color: number, amount: number): number {
  return mixColors(color, 0xffffff, amount);
}

/** WCAG relative luminance of a 0xRRGGBB colour. */
export function luminance(color: number): number {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin((color >> 16) & 0xff) + 0.7152 * lin((color >> 8) & 0xff) + 0.0722 * lin(color & 0xff);
}

/** WCAG contrast ratio between two colours (1..21). */
export function contrastRatio(a: number, b: number): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * Hold to break the ice (armoured arrows), as in the 3D game: the player
 * presses and holds an armoured arrow whose armour is whole; the ice cracks
 * in ICE_HOLD_STEPS audible steps and shatters after ICE_HOLD_MS, and then
 * the arrow is played (GameState: the crack, then the move). Letting go
 * earlier does nothing. The rules themselves are unchanged: GameState still
 * takes two moves for an armoured arrow; the hold just makes both at once.
 *
 * Pure: no Phaser, no DOM.
 */

/** How long the press must last for the ice to break. */
export const ICE_HOLD_MS = 700;
/** Cracking steps during the hold (a tick each), the last one being the break. */
export const ICE_HOLD_STEPS = 4;

export interface IceHoldProgress {
  /** 0 at the press, 1 when the ice breaks (clamped). */
  readonly progress: number;
  /** Steps reached so far, 0..ICE_HOLD_STEPS. */
  readonly step: number;
  /** True once the hold has lasted ICE_HOLD_MS. */
  readonly done: boolean;
}

/** Where a hold stands after `elapsedMs` (negative or NaN count as 0). */
export function iceHoldProgress(elapsedMs: number): IceHoldProgress {
  const elapsed = Number.isFinite(elapsedMs) ? Math.max(0, elapsedMs) : 0;
  const progress = Math.min(1, elapsed / ICE_HOLD_MS);
  return { progress, step: Math.min(ICE_HOLD_STEPS, Math.floor(progress * ICE_HOLD_STEPS)), done: progress >= 1 };
}

import { headOf, step } from '../core/Arrow';
import type { GameState } from '../core/GameState';
import { findSolution } from '../core/solver';

/**
 * The first normal arrow in level order whose way out is clear: what a
 * careful player would tap (test helper, never imported by the game).
 */
export function firstFreeArrow(state: GameState): string | undefined {
  // Mirrors and locks change what is free: ask the rules (same answer as below on every other level).
  if (state.fixtures.length > 0 || state.lockPairs().size > 0) return state.escapableArrows()[0]?.id;
  return state.getArrows().find((a) => {
    if (state.isActivated(a.id)) return false;
    for (let c = step(headOf(a), a.direction); c.row >= 0 && c.col >= 0 && c.row < state.rows && c.col < state.cols; c = step(c, a.direction)) {
      if (state.arrowIdAt(c.row, c.col) !== undefined) return false;
    }
    return true;
  })?.id;
}

/**
 * Plays a level's solution order flawlessly (test helper): skips arrows a
 * bomb or the core already took, and taps an armoured arrow twice (the first
 * tap cracks it). `afterTap` runs after every tap. Returns the number of taps.
 */
export function playSolution(state: GameState, level: Parameters<typeof findSolution>[0], afterTap: () => void = () => {}): number {
  let taps = 0;
  for (const id of findSolution(level)!) {
    while (state.has(id) && state.isPlaying) {
      state.tryMove(id);
      taps++;
      afterTap();
    }
  }
  return taps;
}

import { describe, expect, it } from 'vitest';
import { analyzeDifficulty } from '../core/difficulty';
import { complexityIndex } from '../core/complexity';
import { GameState } from '../core/GameState';
import { validateLevel } from '../core/levelValidation';
import { playSolution } from '../testing/play';
import level401 from './level401';
import level416 from './level416';

const clock = () => 0;

describe('World 5 tutorials', () => {
  it('are valid, small and solvable flawlessly', () => {
    for (const level of [level401, level416]) {
      validateLevel(level);
      expect(level.arrows.length, `level ${level.id}`).toBeLessThanOrEqual(15);
      expect(level.tier).toBeUndefined();
      const state = new GameState(level, { clock });
      playSolution(state, level);
      expect(state.snapshot()).toMatchObject({ status: 'won', mistakes: 0, stars: 3 });
    }
  });

  it('Level 401 teaches portals: an arrow is blocked beyond the far portal', () => {
    expect(level401.fixtures?.every((f) => f.kind === 'portal')).toBe(true);
    const state = new GameState(level401, { clock });
    expect(state.tryMove('a')).toMatchObject({ kind: 'blocked', blockerId: 'b' });
    expect(state.tryMove('i')).toMatchObject({ kind: 'blocked', blockerId: 'c' });
    expect(state.exitTrace(level401.arrows.find((x) => x.id === 'a')!).turns[0]).toMatchObject({ cell: { row: 1, col: 3 }, to: { row: 5, col: 1 } });
  });

  it('Level 416 teaches twins: a free twin waits for its twin', () => {
    expect(level416.fixtures).toBeUndefined();
    const state = new GameState(level416, { clock });
    expect(state.tryMove('a')).toMatchObject({ kind: 'blocked', blockerId: 'c', lifeLost: true });
    expect(state.tryMove('h')).toMatchObject({ kind: 'blocked', blockerId: 'b', lifeLost: true });
    state.tryMove('k');
    // `c` leaves: red `a` is released together with its twin `b`, then red `h` with its twin `e`.
    const r = state.tryMove('c');
    expect(r.kind === 'cleared' && r.chain.map((x) => x.arrowId)).toEqual(['a', 'b', 'h', 'e']);
  });

  it('sit near the floor of the raised World 5 curve', () => {
    for (const level of [level401, level416]) {
      const ci = complexityIndex(level, analyzeDifficulty(level, { lives: false })).value;
      expect(ci, `level ${level.id}`).toBeGreaterThan(25);
      expect(ci, `level ${level.id}`).toBeLessThan(55);
    }
  });
});

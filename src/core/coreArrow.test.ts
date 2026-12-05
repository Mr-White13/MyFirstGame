import { describe, expect, it } from 'vitest';
import { hintTarget } from '../boosters/Boosters';
import { getLevel } from '../levels';
import { levelFromMap } from '../levels/levelMap';
import { GameState } from './GameState';
import { validateLevel } from './levelValidation';
import { analyzeCore, withCore } from './solver';

/**
 * The Core Arrow `k` (top left) points right into `b`; `b` points down into
 * `c`; `c` is free. So the core's route is b and c. `d` is free and blocks
 * the decoys `e` and `f`, which never matter for the core.
 */
const MAP = [
  'k> b  .  .', //
  '.  bv .  .',
  '.  .  f> d^',
  '.  c< .  e^',
];
const LEVEL = levelFromMap(301, MAP, { core: 'k' });

function play(level = LEVEL): GameState {
  let now = 0;
  // Taps 10 s apart: no streak bonus unless a test wants one.
  return new GameState(level, { clock: () => (now += 10_000) });
}

describe('Core Arrow', () => {
  it('is marked by levelFromMap and validated (one per level at most)', () => {
    expect(LEVEL.arrows.filter((a) => a.core).map((a) => a.id)).toEqual(['k']);
    expect(() => levelFromMap(301, MAP, { core: 'z' })).toThrow(/no arrow "z"/);
    const twoCores = { ...LEVEL, arrows: LEVEL.arrows.map((a) => (a.id === 'd' ? { ...a, core: true } : a)) };
    expect(() => validateLevel(twoCores)).toThrow(/more than one Core Arrow/);
  });

  it('takes every remaining arrow with it when it leaves, and wins the level', () => {
    const state = play();
    expect(state.tryMove('c').kind).toBe('cleared');
    expect(state.tryMove('b').kind).toBe('cleared');
    const result = state.tryMove('k');
    expect(result.kind).toBe('cleared');
    if (result.kind !== 'cleared') return;
    expect(result.collapse.map((r) => r.arrowId)).toEqual(['d', 'e', 'f']);
    expect(result.won).toBe(true);
    const s = state.snapshot();
    expect(s).toMatchObject({ status: 'won', remaining: 0, directClears: 3, coreClears: 3, autoClears: 0, stars: 3 });
  });

  it('collapses the board when a red core is released by a chain reaction', () => {
    const state = play();
    const blocked = state.tryMove('k');
    expect(blocked).toMatchObject({ kind: 'blocked', blockerId: 'b', lifeLost: true });
    state.tryMove('c');
    const result = state.tryMove('b');
    if (result.kind !== 'cleared') throw new Error('expected a clear');
    expect(result.chain.map((r) => r.arrowId)).toEqual(['k']);
    expect(result.collapse.map((r) => r.arrowId)).toEqual(['d', 'e', 'f']);
    expect(state.snapshot()).toMatchObject({ status: 'won', autoClears: 1, coreClears: 3, mistakes: 1, stars: 2 });
  });

  it('a level without a core plays exactly as before', () => {
    const plain = levelFromMap(1, MAP);
    const state = play(plain);
    state.tryMove('c');
    state.tryMove('b');
    const result = state.tryMove('k');
    if (result.kind !== 'cleared') throw new Error('expected a clear');
    expect(result.collapse).toEqual([]);
    expect(state.snapshot()).toMatchObject({ status: 'playing', remaining: 3, coreClears: 0 });
  });

  it('knows its route on the current board', () => {
    const state = play();
    expect(state.coreId).toBe('k');
    expect(state.coreRoute()).toEqual(['b', 'c']);
    state.tryMove('d'); // a decoy: the route doesn't change
    expect(state.coreRoute()).toEqual(['b', 'c']);
    state.tryMove('c');
    expect(state.coreRoute()).toEqual(['b']);
    state.tryMove('b');
    expect(state.coreRoute()).toEqual([]);
    expect(analyzeCore(LEVEL)).toEqual({ coreId: 'k', required: 2, minTaps: 3, buried: 2 / 5 });
    expect(analyzeCore(levelFromMap(1, MAP))).toBeNull();
  });

  it('the Hint follows the route: the core when free, else a free arrow on its route', () => {
    const state = play();
    // Without a core the hint prefers d (it blocks two arrows); with one, only c helps.
    expect(hintTarget(play(levelFromMap(1, MAP)))).toBe('d');
    expect(hintTarget(state)).toBe('c');
    state.tryMove('c');
    expect(hintTarget(state)).toBe('b');
    state.tryMove('b');
    expect(hintTarget(state)).toBe('k');
  });

  it('a streak bonus never takes the core', () => {
    const level = levelFromMap(302, ['a^ b^ c^ d^ e^ f^ g^ h^'], { core: 'a' });
    let now = 0;
    const state = new GameState(level, { clock: () => (now += 100) });
    let last = state.tryMove('b');
    for (const id of ['c', 'd', 'e', 'f']) last = state.tryMove(id);
    if (last.kind !== 'cleared') throw new Error('expected a clear');
    expect(last.bonus.map((r) => r.arrowId)).toEqual(['g', 'h']);
    expect(last.collapse).toEqual([]);
    expect(state.has('a')).toBe(true);
  });

  it('replays to the same board (resume)', () => {
    const state = play();
    state.tryMove('k');
    state.tryMove('c');
    const copy = play();
    copy.replay(state.history);
    // The streak starts fresh after a replay (by design); everything else matches.
    expect({ ...copy.snapshot(), streak: 0, streakAt: null }).toEqual({ ...state.snapshot(), streak: 0, streakAt: null });
    expect(copy.isActivated('k')).toBe(true);
  });

  it('Level 301, the hand-made first core level: valid, the core freed by three clears', () => {
    const level = getLevel(301)!;
    expect(() => validateLevel(level)).not.toThrow();
    expect(analyzeCore(level)).toMatchObject({ coreId: 'k', required: 3, minTaps: 4 });
    const state = new GameState(level);
    for (const id of ['c', 'b', 'd']) expect(state.tryMove(id).kind).toBe('cleared');
    const result = state.tryMove('k');
    expect(result.kind === 'cleared' && result.collapse.length).toBe(11);
    expect(state.isWon).toBe(true);
  });

  it('the level tools pick the arrow buried closest to the middle of a range', () => {
    const plain = levelFromMap(1, MAP);
    expect(withCore(plain, 0.3, 0.5)?.arrows.filter((a) => a.core).map((a) => a.id)).toEqual(['k']);
    expect(withCore(plain, 0.9, 1)).toBeNull();
  });
});

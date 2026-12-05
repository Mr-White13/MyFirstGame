import { describe, expect, it } from 'vitest';
import { hintTarget } from '../boosters/Boosters';
import { getLevel } from '../levels';
import { levelFromMap } from '../levels/levelMap';
import { countAmbiguousJoins } from './difficulty';
import { createRandom } from './random';
import { GameState } from './GameState';
import { validateLevel } from './levelValidation';
import { analyzeCore, findSolution, MIN_KEY_CELLS, withLocks } from './solver';

/**
 * `l` has a clear way out but is locked by the key `k`; `m` waits for `l`.
 * So the order is k, then l, then m.
 */
const MAP = [
  'k> .  .  .', //
  'l> .  .  .',
  'm^ .  .  .',
];
const LEVEL = levelFromMap(341, MAP, { locks: { l: 'k' } });

function play(level = LEVEL): GameState {
  let now = 0;
  return new GameState(level, { clock: () => (now += 10_000) });
}

describe('locks and keys', () => {
  it('are read from level maps and validated', () => {
    expect(LEVEL.arrows.find((a) => a.id === 'l')?.lockedBy).toBe('k');
    expect(() => validateLevel(LEVEL)).not.toThrow();
    expect(() => levelFromMap(341, MAP, { locks: { l: 'z' } })).toThrow(/not an arrow/);
    const self = { ...LEVEL, arrows: LEVEL.arrows.map((a) => (a.id === 'l' ? { ...a, lockedBy: 'l' } : a)) };
    expect(() => validateLevel(self)).toThrow(/locked by itself/);
    // A key is never locked itself (so two arrows can't lock each other).
    expect(() => validateLevel(levelFromMap(341, MAP, { locks: { l: 'k', k: 'l' } }))).toThrow(/locked itself/);
  });

  it('a locked arrow is blocked by its key, even with a clear way out', () => {
    const state = play();
    expect(state.escapableArrows().map((a) => a.id)).toEqual(['k']);
    expect(state.tryMove('l')).toMatchObject({ kind: 'blocked', blockerId: 'k', freePath: [], lifeLost: true });
    expect(state.isActivated('l')).toBe(true);
  });

  it('once the key leaves, the lock is gone: a red locked arrow is released by the chain rule', () => {
    const state = play();
    state.tryMove('l');
    const result = state.tryMove('k');
    if (result.kind !== 'cleared') throw new Error('expected a clear');
    expect(result.chain.map((r) => r.arrowId)).toEqual(['l']);
    expect(state.tryMove('m').kind).toBe('cleared');
    expect(state.isWon).toBe(true);
  });

  it('a locked arrow still blocks the arrows behind it', () => {
    const state = play();
    expect(state.blockerOf('m')).toBe('l');
  });

  it('Level 326, the hand-made first lock level: valid, readable, both locks in play', () => {
    const level = getLevel(326)!;
    expect(() => validateLevel(level)).not.toThrow();
    expect(countAmbiguousJoins(level)).toBe(0);
    const state = play(level);
    expect(state.blockerOf('c')).toBe('k'); // a clear way out, but locked
    expect(state.blockerOf('g')).toBe('c'); // a locked arrow still blocks
    expect(state.blockerOf('e')).toBe('f');
    expect(state.lockPairs()).toEqual(new Map([['k', 0], ['f', 1]]));
    // The tutorial order: clearing d frees the key k.
    expect(state.blockerOf('k')).toBe('d');
    expect(state.escapableArrows().map((a) => a.id)).toContain('d');
    for (const id of findSolution(level)!) expect(state.tryMove(id).kind).toBe('cleared');
    expect(state.isWon).toBe(true);
  });

  it('the level tools add lock pairs that change the order and keep the level solvable, with keys on long arrows', () => {
    const plain = getLevel(40)!;
    const locked = withLocks(plain, 2, createRandom(7), 3)!;
    const pairs = locked.arrows.filter((a) => a.lockedBy);
    expect(pairs.length).toBe(2);
    for (const lock of pairs) {
      expect(lock.cells.length).toBeGreaterThanOrEqual(3);
      expect(locked.arrows.find((a) => a.id === lock.lockedBy)!.cells.length).toBeGreaterThanOrEqual(MIN_KEY_CELLS);
    }
    expect(findSolution(locked)).not.toBeNull();
    expect(withLocks(levelFromMap(1, ['a> .']), 1, createRandom(7))).toBeNull();
  });

  it('the solver, the Hint and the core route account for locks', () => {
    expect(findSolution(LEVEL)).toEqual(['k', 'l', 'm']);
    expect(hintTarget(play())).toBe('k');
    const cored = levelFromMap(341, MAP, { locks: { l: 'k' }, core: 'm' });
    expect(analyzeCore(cored)).toMatchObject({ coreId: 'm', required: 2, minTaps: 3 });
  });
});

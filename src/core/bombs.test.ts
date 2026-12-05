import { describe, expect, it } from 'vitest';
import { getLevel } from '../levels';
import { levelFromMap } from '../levels/levelMap';
import { countAmbiguousJoins } from './difficulty';
import { validateLevel } from './levelValidation';
import { GameState } from './GameState';
import { createRandom } from './random';
import { clearInWaves, findSolution, withArmor, withBombs } from './solver';

/**
 * `b` is a free bomb with `c` above it (blocked by `x`) and `d` below it.
 * `f` waits for `d`. `x` is a free single-cell arrow.
 */
const MAP = [
  'c  c> x^ .', //
  'b< b  .  .',
  'd  d> .  .',
  'f^ .  .  .',
];

function play(options: Parameters<typeof levelFromMap>[2] = {}): GameState {
  let now = 0;
  return new GameState(levelFromMap(361, MAP, options), { clock: () => (now += 10_000) });
}

describe('bombs', () => {
  it('destroy every arrow touching the bomb when it leaves, blocked or not', () => {
    const state = play({ bombs: ['b'] });
    const result = state.tryMove('b');
    if (result.kind !== 'cleared') throw new Error('expected a clear');
    expect(result.blast).toEqual([
      { arrowId: 'c', exitPath: [] },
      { arrowId: 'd', exitPath: [] },
    ]);
    expect(state.getArrows().map((a) => a.id)).toEqual(['f', 'x']);
    expect(state.snapshot()).toMatchObject({ directClears: 1, autoClears: 0, blastClears: 2 });
  });

  it('set off the bombs they destroy', () => {
    const state = play({ bombs: ['b', 'd'] });
    const result = state.tryMove('b');
    if (result.kind !== 'cleared') throw new Error('expected a clear');
    expect(result.blast.map((r) => r.arrowId)).toEqual(['c', 'd', 'f']);
    expect(state.getArrows().map((a) => a.id)).toEqual(['x']);
  });

  it('go off however they leave: a red bomb released by the chain rule explodes too', () => {
    const level = levelFromMap(361, ['a> b  b  .', 'c  c> bv .', '.  .  y> .'], { bombs: ['b'] });
    // `b` turns down into `y`; `a` and `c` point into `b`.
    const state = new GameState(level, { clock: () => 0 });
    expect(state.tryMove('b')).toMatchObject({ kind: 'blocked', blockerId: 'y' }); // the bomb turns red
    const result = state.tryMove('y');
    if (result.kind !== 'cleared') throw new Error('expected a clear');
    expect(result.chain.map((r) => r.arrowId)).toEqual(['b']);
    expect(result.blast.map((r) => r.arrowId)).toEqual(['a', 'c']);
    expect(state.isWon).toBe(true);
  });

  it('are read from level maps and placed by the level tools in the middle of the solve', () => {
    expect(levelFromMap(361, MAP, { bombs: ['b'] }).arrows.find((a) => a.id === 'b')?.bomb).toBe(true);
    expect(() => levelFromMap(361, MAP, { bombs: ['z'] })).toThrow(/no arrow "z"/);
    const big = levelFromMap(1, ['a> .  b^ .', 'c  c> b  .', 'd^ e< e  .', 'd  f  f> .']);
    const bombed = withBombs(big, 1, createRandom(3));
    expect(findSolution(bombed)).not.toBeNull();
    expect(bombed.arrows.filter((a) => a.bomb).length).toBeLessThanOrEqual(1);
    expect(clearInWaves(bombed).stuck).toEqual([]);
  });
});

describe('Level 341, the hand-made first bomb level', () => {
  it('is valid and readable; the bomb clears its blocked neighbours; armour takes two taps', () => {
    const level = getLevel(341)!;
    expect(() => validateLevel(level)).not.toThrow();
    expect(countAmbiguousJoins(level)).toBe(0);
    const state = new GameState(level, { clock: () => 0 });
    expect(state.blockerOf('c')).toBe('d');
    expect(state.blockerOf('e')).toBe('f');
    const blast = state.tryMove('k', 0);
    if (blast.kind !== 'cleared') throw new Error('expected a clear');
    expect(blast.blast.map((r) => r.arrowId)).toEqual(['c', 'd', 'e']);
    expect(state.tryMove('a', 10_000).kind).toBe('cracked');
    expect(state.tryMove('a', 20_000).kind).toBe('cleared');
  });
});

describe('armour', () => {
  it('cracks on the first tap with a clear way out, and leaves on the second', () => {
    const state = play({ armored: ['x'] });
    expect(state.tryMove('x')).toEqual({ kind: 'cracked', arrowId: 'x' });
    expect(state.has('x')).toBe(true);
    expect(state.isCracked('x')).toBe(true);
    expect(state.snapshot()).toMatchObject({ mistakes: 0, directClears: 0 });
    expect(state.tryMove('x').kind).toBe('cleared');
  });

  it('a blocked tap on an armoured arrow is an ordinary blocked tap', () => {
    const state = play({ armored: ['c'] });
    expect(state.tryMove('c')).toMatchObject({ kind: 'blocked', blockerId: 'x', lifeLost: true });
    expect(state.isCracked('c')).toBe(false);
    // Once free, the red arrow is released by the chain rule: armour only stops taps.
    const result = state.tryMove('x');
    if (result.kind !== 'cleared') throw new Error('expected a clear');
    expect(result.chain.map((r) => r.arrowId)).toEqual(['c']);
  });

  it('replays to the same board (resume), cracked armour included', () => {
    const state = play({ armored: ['x'] });
    state.tryMove('x');
    const copy = play({ armored: ['x'] });
    copy.replay(state.history);
    expect(copy.isCracked('x')).toBe(true);
  });

  it('the level tools armour arrows from the first half of the solve, never a bomb', () => {
    const level = withArmor(levelFromMap(361, MAP, { bombs: ['b'] }), 2, createRandom(5));
    const armored = level.arrows.filter((a) => a.armored);
    expect(armored.length).toBe(2);
    expect(armored.some((a) => a.bomb)).toBe(false);
  });
});

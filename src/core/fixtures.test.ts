import { describe, expect, it } from 'vitest';
import { getLevel } from '../levels';
import { levelFromMap, levelToMap } from '../levels/levelMap';
import { countAmbiguousJoins } from './difficulty';
import { GameState } from './GameState';
import { Grid } from './Grid';
import { validateLevel } from './levelValidation';
import { reflect, traceExit } from './PathChecker';
import { findSolution } from './solver';
import { WALL_BLOCKER, type Fixture } from './types';

/**
 * `a` points right into a `\` mirror, which turns it down into `b`. So `a`
 * waits for `b`, although `b` is not on its straight line. `#` is a wall
 * nobody runs into.
 */
const MAP = [
  '.  .  .  #', //
  'a> .  \\  .',
  '.  .  .  .',
  '.  .  b  b>',
];
const LEVEL = levelFromMap(321, MAP);

describe('walls and mirrors', () => {
  it('are read from and written to level maps', () => {
    expect(LEVEL.fixtures).toEqual([
      { kind: 'wall', cell: { row: 0, col: 3 } },
      { kind: 'mirror', cell: { row: 1, col: 2 }, slope: '\\' },
    ]);
    expect(levelToMap(LEVEL)).toEqual(MAP);
    expect(levelFromMap(321, levelToMap(LEVEL))).toEqual(LEVEL);
  });

  it('mirrors turn by their slope', () => {
    expect(['right', 'up', 'left', 'down'].map((d) => reflect('/', d as never))).toEqual(['up', 'right', 'down', 'left']);
    expect(['right', 'down', 'left', 'up'].map((d) => reflect('\\', d as never))).toEqual(['down', 'right', 'up', 'left']);
  });

  it('an arrow is blocked by what stands on its bent way out, then leaves along it', () => {
    const state = new GameState(LEVEL, { clock: () => 0 });
    expect(state.tryMove('a')).toMatchObject({ kind: 'blocked', blockerId: 'b', lifeLost: true, freePath: [{ row: 1, col: 1 }, { row: 1, col: 2 }, { row: 2, col: 2 }] });
    const b = state.tryMove('b');
    if (b.kind !== 'cleared') throw new Error('expected a clear');
    // The red arrow is released by the chain rule along the bend.
    expect(b.chain).toEqual([{ arrowId: 'a', exitPath: [{ row: 1, col: 1 }, { row: 1, col: 2 }, { row: 2, col: 2 }, { row: 3, col: 2 }] }]);
    expect(state.isWon).toBe(true);
  });

  it('a wall stops an arrow for good: such a level is not solvable', () => {
    expect(() => validateLevel(levelFromMap(322, ['a> .  #']))).toThrow(/not solvable/);
    expect(() => validateLevel(levelFromMap(322, ['a^ .  #']))).not.toThrow();
    const grid = new Grid(1, 3, [{ kind: 'wall', cell: { row: 0, col: 2 } }]);
    expect(() => grid.place({ id: 'x', direction: 'up', cells: [{ row: 0, col: 2 }] })).toThrow(/covers a wall/);
    const level = levelFromMap(322, ['a> .  #']);
    const state = new GameState(level, { validate: false });
    expect(state.tryMove('a')).toMatchObject({ kind: 'blocked', blockerId: WALL_BLOCKER, freePath: [{ row: 0, col: 1 }] });
  });

  it('a way out that circles between mirrors forever never leaves', () => {
    const ring: Fixture[] = [
      { kind: 'mirror', cell: { row: 1, col: 1 }, slope: '/' },
      { kind: 'mirror', cell: { row: 1, col: 3 }, slope: '\\' },
      { kind: 'mirror', cell: { row: 3, col: 3 }, slope: '/' },
      { kind: 'mirror', cell: { row: 3, col: 1 }, slope: '\\' },
    ];
    const grid = new Grid(5, 5, ring);
    expect(traceExit({ row: 1, col: 2 }, 'right', 5, 5, (c) => grid.fixtureAt(c)).end).toBe('loop');
    expect(traceExit({ row: 1, col: 0 }, 'down', 5, 5, (c) => grid.fixtureAt(c)).end).toBe('edge');
  });

  it('levels without fixtures trace straight lines, as always', () => {
    const t = traceExit({ row: 1, col: 0 }, 'right', 3, 4);
    expect(t).toEqual({ cells: [{ row: 1, col: 1 }, { row: 1, col: 2 }, { row: 1, col: 3 }], turns: [], direction: 'right', end: 'edge' });
  });

  it('Level 311, the hand-made first mirror level: valid, readable, both mirrors in play', () => {
    const level = getLevel(311)!;
    expect(() => validateLevel(level)).not.toThrow();
    expect(countAmbiguousJoins(level)).toBe(0);
    expect(level.fixtures?.map((f) => f.kind)).toEqual(['mirror', 'wall', 'wall', 'wall', 'mirror']);
    const state = new GameState(level, { clock: () => 0 });
    expect(state.blockerOf('a')).toBe('b'); // around the `/` mirror
    expect(state.blockerOf('c')).toBe('d'); // around the `\` mirror
    findSolution(level)!.forEach((id, i) => expect(state.tryMove(id, i * 10_000).kind).toBe('cleared'));
    expect(state.isWon).toBe(true);
  });

  it('the solver accounts for mirrors', () => {
    expect(findSolution(LEVEL)).toEqual(['b', 'a']);
  });
});

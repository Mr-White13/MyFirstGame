import { describe, expect, it } from 'vitest';
import { levelFromMap, levelToMap } from '../levels/levelMap';
import { GameState } from './GameState';
import { validateLevel } from './levelValidation';
import { traceExit } from './PathChecker';
import { clearInWaves, findSolution, routeTo } from './solver';
import { Grid } from './Grid';
import type { LevelData } from './types';

const clock = () => 0;

/**
 * `a` flies right into portal @0 at (1,2) and comes out of (3,0), still
 * going right, straight into `b`. So `a` waits for `b`.
 */
const PORTALS = levelFromMap(401, [
  '.  .  .  .',
  'a  a> @0 .',
  '.  .  .  .',
  '@0 b  b> .',
]);

describe('portals', () => {
  it('are read from and written to level maps as pairs', () => {
    expect(PORTALS.fixtures).toEqual([
      { kind: 'portal', cell: { row: 1, col: 2 }, to: { row: 3, col: 0 } },
      { kind: 'portal', cell: { row: 3, col: 0 }, to: { row: 1, col: 2 } },
    ]);
    expect(levelToMap(PORTALS)).toEqual(['.  .  .  .', 'a  a> @0 .', '.  .  .  .', '@0 b  b> .']);
    expect(() => levelFromMap(1, ['a> @0 .'])).toThrow(/exactly two/);
  });

  it('carry the way out from one portal to the other, same direction', () => {
    const t = traceExit({ row: 1, col: 1 }, 'right', 4, 4, (c) => PORTALS.fixtures!.find((f) => f.cell.row === c.row && f.cell.col === c.col));
    expect(t.end).toBe('edge');
    expect(t.cells).toEqual([
      { row: 1, col: 2 },
      { row: 3, col: 0 },
      { row: 3, col: 1 },
      { row: 3, col: 2 },
      { row: 3, col: 3 },
    ]);
    expect(t.turns).toEqual([{ cell: { row: 1, col: 2 }, direction: 'right', to: { row: 3, col: 0 } }]);
  });

  it('make an arrow wait for what stands beyond the far portal', () => {
    const s = new GameState(PORTALS, { clock });
    const blocked = s.tryMove('a');
    expect(blocked).toMatchObject({ kind: 'blocked', blockerId: 'b', lifeLost: true });
    const cleared = s.tryMove('b');
    expect(cleared.kind).toBe('cleared');
    // The red `a` is now released through the portal.
    expect(cleared.kind === 'cleared' && cleared.chain.map((r) => r.arrowId)).toEqual(['a']);
    expect(s.isWon).toBe(true);
  });

  it('are checked: a portal must name a portal that names it back', () => {
    const broken: LevelData = { ...PORTALS, fixtures: [{ kind: 'portal', cell: { row: 1, col: 2 }, to: { row: 0, col: 0 } }] };
    expect(() => validateLevel(broken)).toThrow(/no matching portal/);
  });

  it('a way out that loops through portals forever is a wall', () => {
    // Right from (0,1) into the portal at (0,2), out of (0,0), right again into (0,2)...
    const loop = traceExit({ row: 0, col: 1 }, 'right', 1, 4, (c) =>
      c.col === 2 ? { kind: 'portal', cell: c, to: { row: 0, col: 0 } } : c.col === 0 ? { kind: 'portal', cell: c, to: { row: 0, col: 2 } } : undefined,
    );
    expect(loop.end).toBe('loop');
  });
});

/**
 * Twins `a` and `c`: `a` is free, but `c` is blocked by `d`. So neither
 * can leave until `d` has gone; then one tap sends both off.
 */
const TWINS = levelFromMap(
  402,
  [
    'a  a> .  .', //
    '.  .  .  .',
    'c  c> d  d>',
    '.  .  .  .',
  ],
  { twins: [['a', 'c']] },
);

describe('twins', () => {
  it('name each other', () => {
    expect(TWINS.arrows.find((x) => x.id === 'a')?.twin).toBe('c');
    expect(TWINS.arrows.find((x) => x.id === 'c')?.twin).toBe('a');
  });

  it('a free twin is blocked by what blocks its twin', () => {
    const s = new GameState(TWINS, { clock });
    expect(s.escapableArrows().map((x) => x.id)).toEqual(['d']);
    expect(s.tryMove('a')).toMatchObject({ kind: 'blocked', blockerId: 'd', lifeLost: true });
    expect(s.isActivated('a')).toBe(true);
    expect(s.isActivated('c')).toBe(false);
  });

  it('one tap sends both off together', () => {
    const s = new GameState(TWINS, { clock });
    s.tryMove('d');
    const r = s.tryMove('c');
    expect(r.kind === 'cleared' && r.twin?.arrowId).toBe('a');
    expect(s.isWon).toBe(true);
    expect(s.snapshot()).toMatchObject({ directClears: 2, autoClears: 1, remaining: 0 });
  });

  it('a red twin is released with its twin by the chain rule', () => {
    const s = new GameState(TWINS, { clock });
    s.tryMove('a'); // blocked: red
    const r = s.tryMove('d');
    expect(r.kind === 'cleared' && r.chain.map((x) => x.arrowId)).toEqual(['a', 'c']);
    expect(s.isWon).toBe(true);
  });

  it('twins may fly through each other', () => {
    // `a` points down through `b`'s body; `b` points right, clear. Both leave together.
    const level = levelFromMap(403, ['av .  .', 'b  b  b>'], { twins: [['a', 'b']] });
    expect(findSolution(level)).toEqual(['a', 'b']);
    const s = new GameState(level, { clock });
    expect(s.tryMove('a').kind).toBe('cleared');
    expect(s.isWon).toBe(true);
  });

  it('the solver keeps pairs together', () => {
    expect(findSolution(TWINS)).toEqual(['d', 'a', 'c']);
    expect(clearInWaves(TWINS).waves.map((w) => w.map((x) => x.id))).toEqual([['d'], ['a', 'c']]);
    const grid = new Grid(TWINS.rows, TWINS.cols);
    TWINS.arrows.forEach((x) => grid.place(x));
    const byId = new Map(TWINS.arrows.map((x) => [x.id, x]));
    expect(routeTo(byId.get('a')!, grid, (id) => byId.get(id)!).sort()).toEqual(['c', 'd']);
  });

  it('a bomb that destroys one twin destroys both', () => {
    const level = levelFromMap(
      404,
      [
        'k  k> .  .', //
        'a  a> .  .',
        '.  .  .  .',
        'c  c> .  .',
      ],
      { twins: [['a', 'c']], bombs: ['k'] },
    );
    const s = new GameState(level, { clock });
    const r = s.tryMove('k');
    expect(r.kind === 'cleared' && r.blast.map((x) => x.arrowId)).toEqual(['a', 'c']);
    expect(s.isWon).toBe(true);
  });

  it('are checked: matching pairs, and no other marker', () => {
    expect(() => validateLevel({ ...TWINS, arrows: TWINS.arrows.map((x) => (x.id === 'c' ? { ...x, twin: undefined } : x)) })).toThrow(/matching twin/);
    expect(() => validateLevel({ ...TWINS, arrows: TWINS.arrows.map((x) => (x.id === 'a' ? { ...x, bomb: true } : x)) })).toThrow(/can't also be/);
  });

  it('a level whose twins can never both be free is unsolvable', () => {
    // `a` waits for `d`, `d` waits for `b`, and `b` only leaves with `a`.
    const stuck = levelFromMap(406, ['a> dv .', '.  b  b>'], { twins: [['a', 'b']] });
    expect(findSolution(stuck)).toBeNull();
    expect(() => validateLevel(stuck)).toThrow(/not solvable/);
  });
});

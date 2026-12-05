import { describe, expect, it } from 'vitest';
import { headOf } from '../core/Arrow';
import { countAmbiguousJoins } from '../core/difficulty';
import { Grid } from '../core/Grid';
import { traceExit } from '../core/PathChecker';
import type { LevelData } from '../core/types';
import { LEVELS } from './index';
import { family } from './world4.test-helper';

/*
 * The walls and mirrors levels of World 4 (introduced at Level 311): every one has walls and
 * mirrors (LevelData.fixtures). Level 321 is hand-designed; 322–340 were
 * generated from tools/level-plan.json (`mirrors`, `walls`, and
 * `minTurnedShare` so the mirrors matter). Same rhythm as every chapter:
 * hard at 4, 7, 13, 16 and 19, one-life at 5 and 15, named very hard levels
 * at 10 and 20.
 */
const MIRRORS = family('mirrors');

/** Share of a level's arrows whose way out a mirror turns. */
function turnedShare(level: LevelData): number {
  const grid = new Grid(level.rows, level.cols, level.fixtures);
  const turned = level.arrows.filter((a) => traceExit(headOf(a), a.direction, level.rows, level.cols, (c) => grid.fixtureAt(c)).turns.length > 0);
  return turned.length / level.arrows.length;
}

describe('chapter 17: walls and mirrors', () => {
  it('are 20 levels of World 4, starting with Level 311, each with mirrors; no earlier level has fixtures', () => {
    expect(MIRRORS.length).toBe(20);
    expect(MIRRORS[0].id).toBe(311);
    for (const l of MIRRORS) expect(l.fixtures?.some((f) => f.kind === 'mirror'), `level ${l.id}`).toBe(true);
    expect(LEVELS.slice(0, 310).some((l) => l.fixtures?.length)).toBe(false);
  });

  it('keep their share of the campaign rhythm: 5 hard, 2 very hard (THE PRISM, THE LABYRINTH), 2 one-life', () => {
    const at = (tier: string) => MIRRORS.filter((l) => (l.tier ?? 'normal') === tier);
    expect(at('hard').length).toBe(5);
    expect(at('very hard').map((l) => l.name).sort()).toEqual(['THE LABYRINTH','THE PRISM']);
    expect(MIRRORS.filter((l) => l.lives === 1).length).toBe(2);
  });

  it('make the mirrors matter: a real share of arrows is turned by one', () => {
    for (const l of MIRRORS) expect(turnedShare(l), `level ${l.id}`).toBeGreaterThanOrEqual(0.15);
  });

  it('have no arrows that read as one, and no way out that ends at a wall', () => {
    for (const l of MIRRORS) {
      expect(countAmbiguousJoins(l), `level ${l.id}`).toBe(0);
      const grid = new Grid(l.rows, l.cols, l.fixtures);
      for (const a of l.arrows) expect(traceExit(headOf(a), a.direction, l.rows, l.cols, (c) => grid.fixtureAt(c)).end, `level ${l.id} arrow ${a.id}`).toBe('edge');
    }
  });
});

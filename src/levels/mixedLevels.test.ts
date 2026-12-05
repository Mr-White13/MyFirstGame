import { describe, expect, it } from 'vitest';
import { countAmbiguousJoins } from '../core/difficulty';
import { Grid } from '../core/Grid';
import { analyzeCore } from '../core/solver';
import type { LevelData } from '../core/types';
import { LEVELS } from './index';
import { family } from './world4.test-helper';

/*
 * The mixed levels of World 4: every one combines two or more
 * of the World 4 mechanics (Core Arrow, walls and mirrors, locks, bombs,
 * armour); the bosses at 390 and 400 use all of them. Generated from
 * tools/level-plan.json. Same rhythm as every chapter.
 */
const MIXED = family('mixed');

function mechanics(l: LevelData): string[] {
  return [
    l.arrows.some((a) => a.core) && 'core',
    (l.fixtures?.length ?? 0) > 0 && 'mirrors',
    l.arrows.some((a) => a.lockedBy !== undefined) && 'locks',
    l.arrows.some((a) => a.bomb) && 'bombs',
    l.arrows.some((a) => a.armored) && 'armor',
  ].filter((m): m is string => typeof m === 'string');
}

describe('chapter 20: mixed mechanics', () => {
  it('are levels of World 4 after every mechanic is introduced, each combining at least two', () => {
    expect(MIXED.length).toBeGreaterThanOrEqual(19);
    expect(MIXED[0].id).toBeGreaterThan(343);
    for (const l of MIXED) expect(mechanics(l).length, `level ${l.id}: ${mechanics(l).join(', ')}`).toBeGreaterThanOrEqual(2);
    expect(mechanics(MIXED.find((l) => l.name === 'THE GAUNTLET')!).length).toBeGreaterThanOrEqual(4);
    expect(mechanics(LEVELS[399])).toEqual(['core', 'mirrors', 'locks', 'bombs', 'armor']); // THE FINALE
  });

  it('include THE GAUNTLET and end World 4 on THE FINALE', () => {
    expect(MIXED.filter((l) => l.tier === 'very hard').map((l) => l.name).sort()).toEqual(['THE FINALE', 'THE GAUNTLET']);
    expect(LEVELS.at(-1)?.name).toBe('THE FINALE');
  });

  it('never put a bomb next to the Core Arrow (its blast would win at once)', () => {
    for (const l of MIXED.filter((x) => x.arrows.some((a) => a.core))) {
      const grid = new Grid(l.rows, l.cols, l.fixtures);
      l.arrows.forEach((a) => grid.place(a));
      const core = l.arrows.find((a) => a.core)!;
      const near = new Set(
        core.cells.flatMap((c) =>
          [{ row: c.row - 1, col: c.col }, { row: c.row + 1, col: c.col }, { row: c.row, col: c.col - 1 }, { row: c.row, col: c.col + 1 }].map((n) => grid.occupantAt(n)),
        ),
      );
      expect(l.arrows.some((a) => a.bomb && near.has(a.id)), `level ${l.id}`).toBe(false);
      expect(analyzeCore(l)!.buried, `level ${l.id}`).toBeGreaterThanOrEqual(0.3);
    }
  });

  it('have no arrows that read as one', () => {
    for (const l of MIXED) expect(countAmbiguousJoins(l), `level ${l.id}`).toBe(0);
  });
});

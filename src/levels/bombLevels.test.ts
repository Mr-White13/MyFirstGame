import { describe, expect, it } from 'vitest';
import { countAmbiguousJoins } from '../core/difficulty';
import { Grid } from '../core/Grid';
import type { ArrowData, LevelData } from '../core/types';
import { LEVELS } from './index';
import { family } from './world4.test-helper';

/*
 * The bombs and armour levels of World 4 (introduced at Level 341): bomb arrows (ArrowData.bomb)
 * and armoured arrows (ArrowData.armored). Level 361 is hand-designed;
 * 362–380 were generated from tools/level-plan.json (`bombs`, `armor`).
 * Same rhythm as every chapter.
 */
const BOMBS = family('bombs');

/** Arrows touching `a` side by side on the level's starting board. */
function neighbours(level: LevelData, a: ArrowData): Set<string> {
  const grid = new Grid(level.rows, level.cols, level.fixtures);
  level.arrows.forEach((x) => grid.place(x));
  const out = new Set<string>();
  for (const c of a.cells) {
    for (const n of [{ row: c.row - 1, col: c.col }, { row: c.row + 1, col: c.col }, { row: c.row, col: c.col - 1 }, { row: c.row, col: c.col + 1 }]) {
      const id = grid.occupantAt(n);
      if (id !== undefined && id !== a.id) out.add(id);
    }
  }
  return out;
}

describe('chapter 19: bombs and armour', () => {
  it('are levels of World 4 from Level 341 on, each with bombs or armour; no earlier level has either', () => {
    expect(BOMBS.length).toBeGreaterThanOrEqual(20);
    expect(BOMBS[0].id).toBe(341);
    for (const l of BOMBS) {
      expect(l.arrows.some((a) => a.bomb), `level ${l.id}`).toBe(true);
      expect(l.arrows.some((a) => a.armored), `level ${l.id}`).toBe(true);
    }
    expect(LEVELS.slice(0, 340).some((l) => l.arrows.some((a) => a.bomb || a.armored))).toBe(false);
  });

  it('include their bosses, THE MINEFIELD and THE DETONATOR', () => {
    expect(BOMBS.filter((l) => l.tier === 'very hard').map((l) => l.name).sort()).toEqual(['THE DETONATOR', 'THE MINEFIELD']);
  });

  it('place every bomb in a cluster (two or more neighbours), never next to another bomb', () => {
    for (const l of BOMBS) {
      for (const bomb of l.arrows.filter((a) => a.bomb)) {
        const near = neighbours(l, bomb);
        expect(near.size, `level ${l.id} bomb ${bomb.id}`).toBeGreaterThanOrEqual(2);
        expect([...near].some((id) => l.arrows.find((a) => a.id === id)?.bomb), `level ${l.id} bomb ${bomb.id}`).toBe(false);
      }
    }
  });

  it('never armour a bomb, and have no arrows that read as one', () => {
    for (const l of BOMBS) {
      expect(l.arrows.some((a) => a.bomb && a.armored), `level ${l.id}`).toBe(false);
      expect(countAmbiguousJoins(l), `level ${l.id}`).toBe(0);
    }
  });
});

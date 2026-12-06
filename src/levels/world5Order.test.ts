import { describe, expect, it } from 'vitest';
import type { LevelData } from '../core/types';
import { LEVELS } from './index';

/*
 * World 5 (Levels 401–500): portals (tutorial 401) and twins (tutorial 416)
 * join the World 4 mechanics. Each new mechanic is introduced by its
 * hand-made tutorial and two easy levels before any other level uses it;
 * the rhythm slots are the same as in World 4 (hard at 4, 7, 13, 16, 19;
 * one-life at 5, 15; a named very hard boss at 10 and 20 of every chapter).
 * World 5 is harder by design: boards stay small (at most 22×16, bosses
 * 26×19) and almost every level combines two or more mechanics.
 */
const WORLD5 = LEVELS.slice(400, 500);

type Mechanic = 'core' | 'mirrors' | 'locks' | 'bombs' | 'portals' | 'twins';

function mechanicsOf(l: LevelData): Mechanic[] {
  const out: Mechanic[] = [];
  if (l.arrows.some((a) => a.core)) out.push('core');
  if ((l.fixtures ?? []).some((f) => f.kind !== 'portal')) out.push('mirrors');
  if (l.arrows.some((a) => a.lockedBy !== undefined)) out.push('locks');
  if (l.arrows.some((a) => a.bomb || a.armored)) out.push('bombs');
  if ((l.fixtures ?? []).some((f) => f.kind === 'portal')) out.push('portals');
  if (l.arrows.some((a) => a.twin !== undefined)) out.push('twins');
  return out;
}

const slotOf = (l: LevelData): number => ((l.id - 1) % 20) + 1;
const TUTORIALS: Record<'portals' | 'twins', number> = { portals: 401, twins: 416 };
/** The tutorials and the two easy levels after each: one mechanic only. */
const INTRODUCTION = new Set([401, 402, 403, 416, 417, 418]);

describe('World 5 order', () => {
  it('is complete, in order', () => {
    expect(WORLD5.map((l) => l.id)).toEqual(Array.from({ length: 100 }, (_, i) => 401 + i));
  });

  it('introduces portals and twins with their tutorials, before any level uses them', () => {
    for (const [m, id] of Object.entries(TUTORIALS) as ['portals' | 'twins', number][]) {
      const first = LEVELS.find((l) => mechanicsOf(l).includes(m))!;
      expect(first.id, `first ${m} level`).toBe(id);
      expect(mechanicsOf(first)).toEqual([m]);
      expect(first.arrows.length, `tutorial ${id} is small`).toBeLessThanOrEqual(15);
      for (const next of [id + 1, id + 2]) expect(mechanicsOf(LEVELS[next - 1]), `level ${next}`).toEqual([m]);
    }
  });

  it('combines two or more mechanics on every level after the introductions', () => {
    for (const l of WORLD5) {
      if (INTRODUCTION.has(l.id)) continue;
      expect(mechanicsOf(l).length, `level ${l.id}`).toBeGreaterThanOrEqual(2);
    }
  });

  it('keeps the campaign rhythm on every position, with a named boss every 10 levels', () => {
    for (const l of WORLD5) {
      const k = slotOf(l);
      // The twins tutorial (416) sits on a hard slot but stays a small, easy level.
      const tier = [10, 20].includes(k) ? 'very hard' : [4, 7, 13, 16, 19].includes(k) && l.id !== TUTORIALS.twins ? 'hard' : undefined;
      expect(l.tier, `level ${l.id}`).toBe(tier);
      expect(l.lives, `level ${l.id}`).toBe([5, 15].includes(k) ? 1 : undefined);
      expect(Boolean(l.name), `level ${l.id}`).toBe(tier === 'very hard');
    }
    expect(WORLD5.at(-1)?.name).toBe('THE NEW WORLD');
  });

  it('keeps boards phone-sized: at most 22×16, bosses 26×19', () => {
    for (const l of WORLD5) {
      const [rows, cols] = l.tier === 'very hard' ? [26, 19] : [22, 16];
      expect(l.rows, `level ${l.id}`).toBeLessThanOrEqual(rows);
      expect(l.cols, `level ${l.id}`).toBeLessThanOrEqual(cols);
    }
  });
});

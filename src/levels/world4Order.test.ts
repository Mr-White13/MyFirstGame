import { describe, expect, it } from 'vitest';
import { family, familyOf, mechanicsOf, slotOf, WORLD4, type Mechanic } from './world4.test-helper';

/*
 * World 4 (Levels 301–400) interleaves its mechanics instead of giving each
 * a block of 20: every mechanic is introduced by its hand-made tutorial and
 * two easy levels, then shares the following levels with the ones before it;
 * mixed levels come once every mechanic is known. Every level sits in a
 * rhythm slot of its own kind (hard at 4, 7, 13, 16, 19; one-life at 5, 15;
 * very hard at 10, 20 of every chapter), and THE FINALE ends the world.
 */
const TUTORIALS: Record<Mechanic, number> = { core: 301, mirrors: 311, locks: 326, bombs: 341 };

describe('World 4 order', () => {
  it('introduces each mechanic with its hand-made tutorial, before any level uses it', () => {
    for (const [m, id] of Object.entries(TUTORIALS) as [Mechanic, number][]) {
      const tutorial = WORLD4[id - 301];
      expect(mechanicsOf(tutorial), `tutorial ${id}`).toEqual([m]);
      expect(tutorial.tier, `tutorial ${id}`).toBeUndefined();
      expect(tutorial.arrows.length, `tutorial ${id} is small`).toBeLessThanOrEqual(15);
      const first = WORLD4.find((l) => mechanicsOf(l).includes(m))!;
      expect(first.id, `first ${m} level`).toBe(id);
    }
  });

  it('follows every tutorial with easy levels of the same mechanic', () => {
    for (const [m, id] of Object.entries(TUTORIALS) as [Mechanic, number][]) {
      const next = WORLD4.slice(id - 300).filter((l) => (l.tier ?? 'normal') === 'normal' && l.lives === undefined).slice(0, 2);
      for (const l of next) expect(familyOf(l), `after the ${m} tutorial: level ${l.id}`).toBe(m);
    }
  });

  it('interleaves the mechanics: no chapter after the first is a single family', () => {
    for (let chapter = 17; chapter <= 20; chapter++) {
      const levels = WORLD4.slice((chapter - 16) * 20, (chapter - 15) * 20);
      expect(new Set(levels.map(familyOf)).size, `chapter ${chapter}`).toBeGreaterThanOrEqual(3);
    }
  });

  it('keeps the campaign rhythm on every position', () => {
    for (const l of WORLD4) {
      const k = slotOf(l);
      const tier = [10, 20].includes(k) ? 'very hard' : [4, 7, 13, 16, 19].includes(k) ? 'hard' : undefined;
      expect(l.tier, `level ${l.id}`).toBe(tier);
      expect(l.lives, `level ${l.id}`).toBe([5, 15].includes(k) ? 1 : undefined);
    }
    expect(WORLD4.at(-1)?.name).toBe('THE FINALE');
  });

  it('has the families it was built from: 20 core, 20 mirror, 20 lock and the bomb and mixed levels', () => {
    expect(family('core').length).toBe(20);
    expect(family('mirrors').length).toBe(20);
    expect(family('locks').length).toBe(20);
    // One mixed level uses bombs and armour only, so by content it reads as a bomb level.
    expect(family('bombs').length + family('mixed').length).toBe(40);
    expect(WORLD4.filter((l) => l.name).map((l) => l.name).sort()).toEqual(
      ['THE CORE', 'THE FINALE', 'THE GAUNTLET', 'THE KEEP', 'THE LABYRINTH', 'THE MINEFIELD', 'THE DETONATOR', 'THE PRISM', 'THE REACTOR', 'THE VAULT'].sort(),
    );
  });
});

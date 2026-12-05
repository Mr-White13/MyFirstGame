import { describe, expect, it } from 'vitest';
import { countAmbiguousJoins } from '../core/difficulty';
import { clearInWaves, MIN_KEY_CELLS } from '../core/solver';
import type { LevelData } from '../core/types';
import { LEVELS } from './index';
import { family } from './world4.test-helper';

/*
 * The locks and keys levels of World 4 (introduced at Level 326): every one has padlocked
 * arrows (ArrowData.lockedBy). Level 341 is hand-designed; 342–360 were
 * generated from tools/level-plan.json (`locks`: pairs added after the fill,
 * each lock on an arrow that is free early, each key one that gets free
 * late). Same rhythm as every chapter: hard at 4, 7, 13, 16 and 19,
 * one-life at 5 and 15, named very hard levels at 10 and 20.
 */
const LOCKS = family('locks');
const locked = (l: LevelData) => l.arrows.filter((a) => a.lockedBy !== undefined);

describe('chapter 18: locks and keys', () => {
  it('are 20 levels of World 4, starting with Level 326, each with locks; no earlier level has any', () => {
    expect(LOCKS.length).toBe(20);
    expect(LOCKS[0].id).toBe(326);
    for (const l of LOCKS) expect(locked(l).length, `level ${l.id}`).toBeGreaterThanOrEqual(2);
    expect(LEVELS.slice(0, 325).some((l) => locked(l).length > 0)).toBe(false);
  });

  it('keep their share of the campaign rhythm: 5 hard, 2 very hard (THE VAULT, THE KEEP), 2 one-life', () => {
    const at = (tier: string) => LOCKS.filter((l) => (l.tier ?? 'normal') === tier);
    expect(at('hard').length).toBe(5);
    expect(at('very hard').map((l) => l.name).sort()).toEqual(['THE KEEP','THE VAULT']);
    expect(LOCKS.filter((l) => l.lives === 1).length).toBe(2);
  });

  it('use one key per lock, never a locked arrow as a key, and at most four pairs, so every pair has its own colour', () => {
    for (const l of LOCKS) {
      const keys = locked(l).map((a) => a.lockedBy!);
      expect(new Set(keys).size, `level ${l.id}`).toBe(keys.length);
      expect(keys.some((k) => locked(l).some((a) => a.id === k)), `level ${l.id}`).toBe(false);
      expect(keys.length, `level ${l.id}`).toBeLessThanOrEqual(4);
    }
  });

  it('make the locks matter: every locked arrow would be free before its key', () => {
    for (const l of LOCKS.slice(1)) {
      const open = { ...l, arrows: l.arrows.map(({ lockedBy: _, ...a }) => a) };
      const wave = new Map<string, number>();
      clearInWaves(open).waves.forEach((w, i) => w.forEach((a) => wave.set(a.id, i)));
      for (const a of locked(l)) expect(wave.get(a.id)!, `level ${l.id} lock ${a.id}`).toBeLessThan(wave.get(a.lockedBy!)!);
    }
  });

  it('put keys on long arrows and padlocks on arrows with room for the glyph (every World 4 level)', () => {
    for (const l of LEVELS.filter((x) => locked(x).length > 0)) {
      // The hand-made first lock level is a small board with big cells.
      const keyCells = l.id === 326 ? 3 : MIN_KEY_CELLS;
      for (const a of locked(l)) {
        const key = l.arrows.find((k) => k.id === a.lockedBy)!;
        expect(key.cells.length, `level ${l.id} key ${key.id}`).toBeGreaterThanOrEqual(keyCells);
        expect(a.cells.length, `level ${l.id} lock ${a.id}`).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('have no arrows that read as one', () => {
    for (const l of LOCKS) expect(countAmbiguousJoins(l), `level ${l.id}`).toBe(0);
  });
});

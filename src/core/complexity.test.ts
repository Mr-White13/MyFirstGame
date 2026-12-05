import { describe, expect, it } from 'vitest';
import { LEVELS } from '../levels';
import { levelFromMap } from '../levels/levelMap';
import { RELEASED_LEVELS, WORLD_TARGETS, complexityIndex, complexityTarget } from './complexity';
import { analyzeDifficulty } from './difficulty';
import type { LevelData } from './types';

const small = levelFromMap(1, [
  '.  .  .  .  .',
  'c> .  .  a  .',
  '.  .  .  a^ .',
  '.  .  .  .  .',
  'b  b> .  .  .',
]);
const report = analyzeDifficulty(small, { lives: false });

const withFlags = (level: LevelData, flags: Partial<LevelData['arrows'][number]>[]): LevelData => ({
  ...level,
  arrows: level.arrows.map((a, i) => ({ ...a, ...(flags[i] ?? {}) })),
});

describe('complexityIndex', () => {
  it('is deterministic and stays within 0..100', () => {
    for (const level of [small, LEVELS[0], LEVELS[300], LEVELS[RELEASED_LEVELS - 1]]) {
      const r = analyzeDifficulty(level, { lives: false });
      const ci = complexityIndex(level, r);
      expect(ci).toEqual(complexityIndex(level, r));
      expect(ci.value).toBeGreaterThanOrEqual(0);
      expect(ci.value).toBeLessThanOrEqual(100);
    }
  }, 30_000); // real levels: a second alone, more when the whole suite runs in parallel

  it('weights add up to 100', () => {
    expect(complexityIndex(small, report).components.reduce((s, c) => s + c.weight, 0)).toBe(100);
  });

  it('gives no rules load to a classic level', () => {
    const ci = complexityIndex(small, report);
    expect(ci.mechanicKinds).toBe(0);
    expect(ci.specialPieces).toBe(0);
    expect(ci.components.find((c) => c.name === 'rules')!.value).toBe(0);
  });

  it('rises with more mechanic kinds on the same board', () => {
    const one = complexityIndex(withFlags(small, [{ bomb: true }]), report);
    const two = complexityIndex(withFlags(small, [{ bomb: true }, { armored: true }]), report);
    const three = complexityIndex(withFlags(small, [{ bomb: true }, { armored: true }, { core: true }]), report);
    expect(one.mechanicKinds).toBe(1);
    expect(three.mechanicKinds).toBe(3);
    expect(two.value).toBeGreaterThan(one.value);
    expect(three.value).toBeGreaterThan(two.value);
    expect(one.value).toBeGreaterThan(complexityIndex(small, report).value);
  });

  it('counts walls and mirrors as one kind', () => {
    const fixtures: LevelData['fixtures'] = [
      { kind: 'wall', cell: { row: 0, col: 4 } },
      { kind: 'mirror', cell: { row: 3, col: 0 }, slope: '/' },
    ];
    const ci = complexityIndex({ ...small, fixtures }, report);
    expect(ci.mechanicKinds).toBe(1);
    expect(ci.specialPieces).toBe(2);
  });

  it('adds pressure for a one-life level', () => {
    expect(complexityIndex({ ...small, lives: 1 }, report).value - complexityIndex(small, report).value).toBeCloseTo(10, 1);
  });

  it('rates World 4 levels with mechanics above the classic early levels', () => {
    const early = complexityIndex(LEVELS[9], analyzeDifficulty(LEVELS[9], { lives: false })).value;
    const finale = LEVELS[399];
    expect(complexityIndex(finale, analyzeDifficulty(finale, { lives: false })).value).toBeGreaterThan(early);
  }, 30_000); // THE FINALE is a large board: slow when the whole suite runs in parallel
});

describe('complexityTarget', () => {
  it('plans nothing for the existing Levels 1–400 or beyond 1000', () => {
    for (const id of [1, RELEASED_LEVELS, 400, 1001]) expect(complexityTarget(id)).toBeNull();
  });

  it('covers 401–1000 and rises chapter by chapter inside each world', () => {
    let previous = 0;
    for (let id = 401; id <= 1000; id += 20) {
      const target = complexityTarget(id)!;
      expect(target).not.toBeNull();
      // A new world may start a little lower (its new mechanic's tutorial), never inside one.
      if ((id - 401) % 100 !== 0) expect(target.average).toBeGreaterThan(previous);
      expect(target.floor).toBeLessThan(target.average);
      expect(target.ceiling).toBeGreaterThan(target.average);
      previous = target.average;
    }
  });

  it('starts every world higher than the one before', () => {
    WORLD_TARGETS.slice(1).forEach((w, i) => {
      expect(w.start).toBeGreaterThan(WORLD_TARGETS[i].start);
      expect(w.floor).toBeGreaterThanOrEqual(WORLD_TARGETS[i].floor);
      expect(w.ceiling).toBeGreaterThanOrEqual(WORLD_TARGETS[i].ceiling);
    });
  });

  it('starts at each world start value and ends at its end value', () => {
    for (const w of WORLD_TARGETS) {
      expect(complexityTarget(w.first)!.average).toBe(w.start);
      expect(complexityTarget(w.first + 99)!.average).toBe(w.end);
    }
  });
});

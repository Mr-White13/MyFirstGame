import { describe, expect, it } from 'vitest';
import { clearInWaves, findSolution } from '../core/solver';
import { validateLevel } from '../core/levelValidation';
import type { Fixture } from '../core/types';
import { coverage } from './fillLevel';
import { peelLevel } from './peelLevel';

const fixtures: Fixture[] = [
  { kind: 'portal', cell: { row: 2, col: 2 }, to: { row: 9, col: 8 } },
  { kind: 'portal', cell: { row: 9, col: 8 }, to: { row: 2, col: 2 } },
  { kind: 'mirror', cell: { row: 5, col: 6 }, slope: '/' },
  { kind: 'wall', cell: { row: 6, col: 2 } },
];

describe('peelLevel', () => {
  it('makes a fully covered, solvable, deep level with a tight opening', () => {
    const r = peelLevel({ rows: 12, cols: 10, seed: 7, minScore: 0, maxScore: 100, depth: [8, 99], maxInitialFree: 3, minLength: 3, maxLength: 7, attempts: 10 });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    validateLevel(r.level);
    expect(findSolution(r.level)).not.toBeNull();
    expect(coverage(r.level)).toBeGreaterThan(0.97);
    expect(clearInWaves(r.level).waves.length).toBe(r.report.exact.depth);
    expect(r.report.exact.depth).toBeGreaterThanOrEqual(8);
    expect(r.report.exact.initialFree).toBeLessThanOrEqual(3);
  });

  it('builds through mirrors, portals and walls, and is reproducible', () => {
    const o = { rows: 12, cols: 10, seed: 3, minScore: 0, maxScore: 100, depth: [6, 99] as const, maxLength: 7, minCoverage: 0.95, attempts: 10, fixtures };
    const a = peelLevel(o);
    const b = peelLevel(o);
    expect(a.ok && b.ok).toBe(true);
    if (!a.ok || !b.ok) return;
    validateLevel(a.level);
    expect(findSolution(a.level)).not.toBeNull();
    expect(a.level.arrows).toEqual(b.level.arrows);
  });

  it('runs finish on every candidate on target until one passes', () => {
    let calls = 0;
    const r = peelLevel({ rows: 10, cols: 8, seed: 1, minScore: 0, maxScore: 100, attempts: 20, finish: (level, report) => (++calls < 3 ? 'rejected' : { level, report }) });
    expect(r.ok).toBe(true);
    expect(calls).toBe(3);
  });

  // Speed check on a World 5 boss board: PEEL_BENCH=1 PEEL_SEEDS=1,2 npx vitest run src/levelgen/peelLevel.test.ts -t bench --silent=false
  it.skipIf(!process.env.PEEL_BENCH)('bench: 26×19 boss', () => {
    for (const seed of (process.env.PEEL_SEEDS ?? '1,2,3').split(',').map(Number)) {
      const started = Date.now();
      const r = peelLevel({
        rows: 26, cols: 19, seed, minScore: 72, maxScore: 100, depth: [30, 300], maxInitialFree: 4, minLength: 4, maxLength: 24, maxTurns: 6, turnChance: 0.4,
        maxStraight: 5, minCoverage: 0.98, maxShortShare: 0.2, minMeanLength: 6.5, curlChance: 0.2, maxFreeShare: 0.18, minLongRangeShare: 0.5, attempts: 40,
      });
      const s = ((Date.now() - started) / 1000).toFixed(1);
      console.log(r.ok ? `seed ${seed}: ok in ${s}s, attempt ${r.attempt}, score ${r.report.score}, depth ${r.report.exact.depth}, free ${r.report.exact.initialFree}, arrows ${r.level.arrows.length}` : `seed ${seed}: ${r.reason} (${s}s)`);
    }
  }, 900_000);
});

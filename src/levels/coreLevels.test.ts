import { describe, expect, it } from 'vitest';
import { GameState } from '../core/GameState';
import { analyzeCore, routeTo } from '../core/solver';
import { Grid } from '../core/Grid';
import { readProgress } from '../progress/ProgressStorage';
import { LEVELS } from './index';
import { family } from './world4.test-helper';

/*
 * The Core Arrow levels of World 4 (introduced at Level 301): every one has a Core Arrow
 * (see ArrowData.core). Level 301 is hand-designed; 302–320 were generated
 * from tools/level-plan.json (`core` gives how deeply the core is buried).
 * The chapter keeps the campaign rhythm: hard levels at 4, 7, 13, 16 and 19,
 * one-life levels at 5 and 15, and named very hard levels at 10 and 20.
 */
const CORE = family('core');

describe('chapter 16: Core Arrow levels', () => {
  it('are 20 levels of World 4, starting with Level 301, each with exactly one Core Arrow; no earlier level has one', () => {
    expect(CORE.length).toBe(20);
    expect(CORE[0].id).toBe(301);
    for (const l of CORE) expect(l.arrows.filter((a) => a.core), `level ${l.id}`).toHaveLength(1);
    expect(LEVELS.slice(0, 300).some((l) => l.arrows.some((a) => a.core))).toBe(false);
  });

  it('keep their share of the campaign rhythm: 5 hard, 2 very hard (THE REACTOR, THE CORE), 2 one-life', () => {
    const at = (tier: string) => CORE.filter((l) => (l.tier ?? 'normal') === tier);
    expect(at('hard').length).toBe(5);
    expect(at('very hard').map((l) => l.name).sort()).toEqual(['THE CORE','THE REACTOR']);
    expect(CORE.filter((l) => l.lives === 1).length).toBe(2);
  });

  it('bury the core: a real route to clear first, but never the whole board', () => {
    for (const l of CORE) {
      const core = analyzeCore(l)!;
      expect(core.buried, `level ${l.id}`).toBeGreaterThanOrEqual(l.id === 301 ? 0.2 : 0.3);
      expect(core.buried, `level ${l.id}`).toBeLessThanOrEqual(0.85);
    }
    // Deeper towards the finale.
    expect(analyzeCore(CORE.find((l) => l.name === 'THE CORE')!)!.buried).toBeGreaterThan(analyzeCore(CORE[0])!.buried);
  });

  it('can be won by clearing exactly the route, then the core', () => {
    for (const l of CORE) {
      const state = new GameState(l, { validate: false, clock: () => 0 });
      const grid = new Grid(l.rows, l.cols);
      l.arrows.forEach((a) => grid.place(a));
      const byId = new Map(l.arrows.map((a) => [a.id, a]));
      const core = l.arrows.find((a) => a.core)!;
      const route = new Set(routeTo(core, grid, (id) => byId.get(id)!));
      // Clear route arrows whenever one is free, until the core is free.
      for (let guard = 0; route.size > 0 && guard < 10_000; guard++) {
        const next = state.escapableArrows().find((a) => route.has(a.id));
        expect(next, `level ${l.id}: a route arrow is free`).toBeDefined();
        route.delete(next!.id);
        state.tryMove(next!.id, guard * 10_000); // spaced out: no streak bonus
      }
      const result = state.tryMove(core.id, 1e9);
      expect(result.kind, `level ${l.id}`).toBe('cleared');
      expect(state.isWon, `level ${l.id}`).toBe(true);
      expect(state.snapshot().directClears, `level ${l.id}`).toBe(analyzeCore(l)!.minTaps);
    }
  });

  it('open for players who had finished Level 300 before the update', () => {
    const save = JSON.stringify({ version: 4, highestUnlocked: 300, completed: { 300: { bestMoves: 1, revision: 1, bestStars: 3, bestMistakes: 0, bestTimeMs: 1000 } } });
    expect(readProgress(save, LEVELS.length).progress.highestUnlocked).toBe(301);
  });
});

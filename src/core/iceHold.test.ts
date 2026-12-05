import { describe, expect, it } from 'vitest';
import { ICE_HOLD_MS, ICE_HOLD_STEPS, iceHoldProgress } from './iceHold';

describe('hold to break the ice', () => {
  it('starts at nothing and breaks after ICE_HOLD_MS', () => {
    expect(iceHoldProgress(0)).toEqual({ progress: 0, step: 0, done: false });
    expect(iceHoldProgress(ICE_HOLD_MS - 1).done).toBe(false);
    expect(iceHoldProgress(ICE_HOLD_MS)).toEqual({ progress: 1, step: ICE_HOLD_STEPS, done: true });
    expect(iceHoldProgress(ICE_HOLD_MS * 3)).toEqual({ progress: 1, step: ICE_HOLD_STEPS, done: true });
  });

  it('cracks in even steps, one at a time', () => {
    const steps = Array.from({ length: ICE_HOLD_MS + 1 }, (_, ms) => iceHoldProgress(ms).step);
    for (let i = 1; i < steps.length; i++) expect(steps[i] - steps[i - 1]).toBeGreaterThanOrEqual(0);
    for (let i = 1; i < steps.length; i++) expect(steps[i] - steps[i - 1]).toBeLessThanOrEqual(1);
    expect(new Set(steps)).toEqual(new Set([0, 1, 2, 3, 4]));
    expect(iceHoldProgress(ICE_HOLD_MS / ICE_HOLD_STEPS).step).toBe(1);
  });

  it('treats bad clock values as the start of the hold', () => {
    expect(iceHoldProgress(-50).progress).toBe(0);
    expect(iceHoldProgress(Number.NaN).progress).toBe(0);
  });
});

import { describe, expect, it } from 'vitest';
import { AD_FREE_PLAY_MS, INTERSTITIAL_EVERY_LEVELS, INTERSTITIAL_MIN_GAP_MS } from './config';
import { InterstitialAds, interstitialDue, NEW_PACING, type InterstitialAdBackend } from './InterstitialAds';

const PLAYED = AD_FREE_PLAY_MS;

function setup(options: { loadFails?: boolean; showFails?: boolean; canRequest?: boolean } = {}) {
  const log: string[] = [];
  let now = 1_000_000;
  const backend: InterstitialAdBackend = {
    supported: true,
    load: async () => {
      log.push('load');
      if (options.loadFails) throw new Error('no fill');
    },
    show: async () => {
      log.push('show');
      if (options.showFails) throw new Error('failed to show');
    },
  };
  const ads = new InterstitialAds({
    backend,
    canRequest: () => options.canRequest ?? true,
    onShowing: (showing) => log.push(`showing ${showing}`),
    now: () => now,
  });
  const complete = (levels: number) => {
    for (let i = 0; i < levels; i++) ads.levelCompleted();
  };
  return { ads, log, complete, advance: (ms: number) => (now += ms) };
}

describe('interstitial pacing', () => {
  it('is due only after enough completed levels, enough play and enough time since the last ad', () => {
    const due = { levelsSince: INTERSTITIAL_EVERY_LEVELS, lastAdAt: null };
    expect(interstitialDue(due, 0, PLAYED)).toBe(true);
    expect(interstitialDue({ ...due, levelsSince: INTERSTITIAL_EVERY_LEVELS - 1 }, 0, PLAYED)).toBe(false);
    expect(interstitialDue(due, 0, PLAYED - 1)).toBe(false); // the first half hour of play is ad-free
    expect(interstitialDue({ ...due, lastAdAt: 0 }, INTERSTITIAL_MIN_GAP_MS - 1, PLAYED)).toBe(false);
    expect(interstitialDue({ ...due, lastAdAt: 0 }, INTERSTITIAL_MIN_GAP_MS, PLAYED)).toBe(true);
    expect(interstitialDue(NEW_PACING, 0, PLAYED)).toBe(false);
  });

  it('is rare: one in 8 levels, at least 4 minutes apart', () => {
    expect(INTERSTITIAL_EVERY_LEVELS).toBe(8);
    expect(INTERSTITIAL_MIN_GAP_MS).toBe(4 * 60_000);
  });
});

describe('interstitial ads', () => {
  it('show a loaded ad when one is due, pausing the game around it, then start counting again', async () => {
    const { ads, log, complete } = setup();
    await ads.preload();
    complete(INTERSTITIAL_EVERY_LEVELS - 1);
    expect(await ads.maybeShow(PLAYED)).toBe(false);
    complete(1);
    expect(await ads.maybeShow(PLAYED)).toBe(true);
    expect(log).toEqual(['load', 'showing true', 'show', 'showing false', 'load']);
    expect(ads.pacing.levelsSince).toBe(0);
    expect(await ads.maybeShow(PLAYED)).toBe(false);
  });

  it('never make the player wait: no loaded ad means no ad now, and one is loaded for later', async () => {
    const { ads, log, complete } = setup();
    complete(INTERSTITIAL_EVERY_LEVELS);
    expect(await ads.maybeShow(PLAYED)).toBe(false);
    expect(log).toEqual(['load']);
    await ads.preload(); // the load started in the background
    expect(await ads.maybeShow(PLAYED)).toBe(true); // still due, now loaded
  });

  it('keep the minimum gap after a rewarded ad too', async () => {
    const { ads, complete, advance } = setup();
    await ads.preload();
    complete(INTERSTITIAL_EVERY_LEVELS);
    ads.noteOtherAd();
    expect(await ads.maybeShow(PLAYED)).toBe(false);
    advance(INTERSTITIAL_MIN_GAP_MS);
    expect(await ads.maybeShow(PLAYED)).toBe(true);
  });

  it('a failed show keeps the count, so the next level tries again; a failed load shows nothing', async () => {
    const failing = setup({ showFails: true });
    await failing.ads.preload();
    failing.complete(INTERSTITIAL_EVERY_LEVELS);
    expect(await failing.ads.maybeShow(PLAYED)).toBe(false);
    expect(failing.ads.pacing.levelsSince).toBe(INTERSTITIAL_EVERY_LEVELS);
    expect(failing.log).toContain('showing false');

    const empty = setup({ loadFails: true });
    await empty.ads.preload();
    empty.complete(INTERSTITIAL_EVERY_LEVELS);
    expect(await empty.ads.maybeShow(PLAYED)).toBe(false);
    expect(empty.log).not.toContain('show');
  });

  it('request nothing without consent, and nothing at all in browsers', async () => {
    const { ads, log, complete } = setup({ canRequest: false });
    await ads.preload();
    complete(INTERSTITIAL_EVERY_LEVELS);
    expect(await ads.maybeShow(PLAYED)).toBe(false);
    expect(log).toEqual([]);

    const browser = new InterstitialAds({ backend: { supported: false, load: async () => undefined, show: async () => undefined }, canRequest: () => true });
    for (let i = 0; i < INTERSTITIAL_EVERY_LEVELS; i++) browser.levelCompleted();
    expect(await browser.maybeShow(PLAYED)).toBe(false);
  });
});

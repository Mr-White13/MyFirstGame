import { AD_FREE_PLAY_MS, AD_LOAD_TIMEOUT_MS, INTERSTITIAL_EVERY_LEVELS, INTERSTITIAL_MIN_GAP_MS } from './config';

/**
 * Interstitial ads: a full-screen ad between levels, kept rare on purpose.
 *
 * - Only when the player taps "Next level" after completing a campaign level
 *   (never after a failure, never in the Daily League, never mid-level).
 * - At most one every INTERSTITIAL_EVERY_LEVELS completed levels, and at least
 *   INTERSTITIAL_MIN_GAP_MS after the previous ad of any kind (a rewarded ad
 *   the player just watched counts too), so fast, easy levels don't bring
 *   ads closer together.
 * - None during the player's first AD_FREE_PLAY_MS of play.
 * - The player never waits for one: if no ad is loaded at that moment, the
 *   next level opens at once and an ad is loaded for a later turn.
 * - Requests only once consent allows them (the same consent as rewarded ads).
 *
 * The pacing lives in memory: a new app session starts counting from zero,
 * so a short session never ends on an ad and no saved data changes.
 */

/** What the ad SDK must do for interstitials. Every call may reject. */
export interface InterstitialAdBackend {
  /** False in browsers: no ad SDK there. */
  readonly supported: boolean;
  /** Loads one interstitial. */
  load(): Promise<void>;
  /** Shows the loaded interstitial; resolves when it is closed, rejects if it can't be shown. */
  show(): Promise<void>;
}

/** The pacing state: levels completed since the last interstitial, and when the last ad of any kind was on screen. */
export interface InterstitialPacing {
  readonly levelsSince: number;
  readonly lastAdAt: number | null;
}

export const NEW_PACING: InterstitialPacing = { levelsSince: 0, lastAdAt: null };

/** True when an interstitial may be shown now. Pure. */
export function interstitialDue(pacing: InterstitialPacing, now: number, playTimeMs: number): boolean {
  return (
    playTimeMs >= AD_FREE_PLAY_MS &&
    pacing.levelsSince >= INTERSTITIAL_EVERY_LEVELS &&
    (pacing.lastAdAt === null || now - pacing.lastAdAt >= INTERSTITIAL_MIN_GAP_MS)
  );
}

export interface InterstitialAdsDeps {
  readonly backend: InterstitialAdBackend;
  /** True once consent allows ad requests and the SDK has started (see RewardedAds.start). */
  readonly canRequest: () => boolean;
  /** An ad is about to cover the game (true) or is gone (false): pause and resume. */
  readonly onShowing?: (showing: boolean) => void;
  readonly now?: () => number;
  readonly loadTimeoutMs?: number;
  readonly log?: (message: string) => void;
}

export class InterstitialAds {
  private pacingValue: InterstitialPacing = NEW_PACING;
  private ready = false;
  private showing = false;
  private loading?: Promise<void>;

  constructor(private readonly deps: InterstitialAdsDeps) {}

  get pacing(): InterstitialPacing {
    return this.pacingValue;
  }

  /** A campaign level was completed (replays included; test plays and challenges are not counted by the caller). */
  levelCompleted(): void {
    this.pacingValue = { ...this.pacingValue, levelsSince: this.pacingValue.levelsSince + 1 };
  }

  /** Another ad (a rewarded one) was just on screen: the minimum gap counts from it too. */
  noteOtherAd(): void {
    this.pacingValue = { ...this.pacingValue, lastAdAt: this.now() };
  }

  /** Loads one ad if allowed and none is loaded or loading; never throws. */
  preload(): Promise<void> {
    if (!this.deps.backend.supported || this.ready || !this.deps.canRequest()) return Promise.resolve();
    if (!this.loading) this.loading = this.load().finally(() => (this.loading = undefined));
    return this.loading;
  }

  /**
   * Between levels (the player tapped "Next level"): shows an interstitial if
   * one is due and already loaded. Resolves when the ad is closed (true) or
   * at once when none is shown (false). Never throws.
   */
  async maybeShow(playTimeMs: number): Promise<boolean> {
    if (!this.deps.backend.supported || this.showing) return false;
    if (!interstitialDue(this.pacingValue, this.now(), playTimeMs)) return false;
    if (!this.ready) {
      void this.preload(); // for the next turn: the player never waits for an ad
      return false;
    }
    this.showing = true;
    this.ready = false;
    let shown = true;
    this.deps.onShowing?.(true);
    try {
      await this.deps.backend.show();
    } catch (error) {
      this.log('show failed', error);
      shown = false;
    } finally {
      this.deps.onShowing?.(false);
      this.showing = false;
    }
    // A failed show leaves the count as it is, so the next "Next level" tries again.
    if (shown) this.pacingValue = { levelsSince: 0, lastAdAt: this.now() };
    void this.preload();
    return shown;
  }

  private async load(): Promise<void> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        this.deps.backend.load(),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => reject(new Error('load timeout')), this.deps.loadTimeoutMs ?? AD_LOAD_TIMEOUT_MS);
        }),
      ]);
      this.ready = true;
    } catch (error) {
      this.log('load failed', error);
    } finally {
      clearTimeout(timer);
    }
  }

  private now(): number {
    return this.deps.now?.() ?? Date.now();
  }

  private log(message: string, error: unknown): void {
    this.deps.log?.(`[interstitial] ${message}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

/** Browsers: no ad SDK, no interstitials. */
export const NO_INTERSTITIAL_BACKEND: InterstitialAdBackend = {
  supported: false,
  load: async () => Promise.reject(new Error('no ad SDK')),
  show: async () => Promise.reject(new Error('no ad SDK')),
};

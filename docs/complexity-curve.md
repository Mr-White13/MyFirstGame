# NEON ESCAPE: complexity of Levels 1–400 and the target curve to 1000

Measured 2026-11-30 from the level data with `analyzeDifficulty` (the same model as `npm run levels:analyze`), plus a mechanics count. This is a heuristic, not player data: closed testing has no analytics.

## 1. Why a new score

The existing search score (0–100) **saturates**: 353 of the 360 levels after Level 40 score 70 or more ("Very hard"), so it can no longer tell Level 60 from Level 400, and it can't steer generation beyond 400.

The **Complexity Index (CI)** combines the existing metrics with the rules a level uses (0–100):

| Part | Weight | Measures |
|---|---|---|
| Search | 30 | existing search score / 100 |
| Depth | 20 | dependency depth (rounds of clearing), `(depth−1)/(depth−1+15)` |
| Reading load | 15 | arrow count, log scale (150 arrows = 1) |
| Rules | 25 | how many mechanic kinds the level combines (Core, walls/mirrors, locks, bombs, armour; later portals, fuses…) and how many special pieces it has |
| Pressure | 10 | one-life level |

Rules carry a high weight on purpose: from now on, complexity should come from mechanics and depth, not from bigger boards.

## 2. Levels 1–400 today

| Ch | Levels | CI avg | CI range | old score | arrows | depth | mechanic kinds |
|---|---|---|---|---|---|---|---|
| 1 | 1–20 | 28.9 | 11–41 | 49 | 17 | 8 | 0 |
| 2 | 21–40 | 38.8 | 34–49 | 66 | 32 | 14 | 0 |
| 3 | 41–60 | 44.8 | 41–54 | 73 | 61 | 22 | 0 |
| 4 | 61–80 | 45.9 | 43–55 | 74 | 62 | 25 | 0 |
| 5 | 81–100 | 47.5 | 43–56 | 76 | 75 | 30 | 0 |
| 6 | 101–120 | 46.2 | 42–54 | 74 | 52 | 25 | 0 |
| 7 | 121–140 | 47.1 | 44–54 | 75 | 53 | 27 | 0 |
| 8 | 141–160 | 47.4 | 44–56 | 76 | 54 | 28 | 0 |
| 9 | 161–180 | 47.9 | 44–56 | 76 | 60 | 29 | 0 |
| 10 | 181–200 | 48.6 | 45–57 | 77 | 64 | 30 | 0 |
| 11 | 201–220 | 50.7 | 47–58 | 79 | 73 | 34 | 0 |
| 12 | 221–240 | 51.2 | 48–58 | 80 | 75 | 36 | 0 |
| 13 | 241–260 | 51.5 | 47–60 | 80 | 81 | 37 | 0 |
| 14 | 261–280 | 51.9 | 47–61 | 80 | 85 | 38 | 0 |
| 15 | 281–300 | 52.6 | 48–61 | 81 | 91 | 39 | 0 |
| 16 | 301–320 | 52.3 | 25–63 | 71 | 46 | 24 | 1.0 |
| 17 | 321–340 | 54.5 | 27–62 | 74 | 49 | 26 | 1.0 |
| 18 | 341–360 | 61.7 | 28–76 | 73 | 49 | 25 | 1.9 |
| 19 | 361–380 | 64.1 | 54–79 | 78 | 57 | 29 | 1.9 |
| 20 | 381–400 | 63.1 | 53–78 | 77 | 56 | 28 | 1.9 |

By tier (Levels 41–400): normal 49.5 · hard 54.7 · very hard 57.7.

### Findings

1. **Steep start, then a long plateau.** CI climbs from 29 to 45 within 60 levels, then only from 45 to 53 over Levels 41–300 (+0.6 per chapter). Over those 260 levels the only growth was **bigger boards** (61 to 91 arrows). This is the "it's all the same after level 300" risk that competitors' reviews mention. Released levels can't change, so the fix starts at 401.
2. **World 4 works.** Mechanics lift the CI to 62–64 with *smaller* boards (~50 arrows): +2.7 per chapter. Each tutorial dips to 25–28, which is a healthy world-level sawtooth.
3. **The sawtooth in Levels 101–300 is too shallow.** Within a chapter, normal levels average 47, hard 52 and very hard 55. The breathers aren't real breathers. World 4 is better (48–67 inside a chapter).
4. **Board size.** 164 levels exceed 22×16 (352 cells), 30 of them in World 4, and the largest has 1,496 cells. Competitor reviews show tap precision on dense boards is the top non-ad complaint.
5. **One-life rhythm:** a one-life level every 20 levels in 101–200, then every 10 from 205. Keep it as is, so pressure doesn't grow on top of complexity.

## 3. Target curve to Level 1000

Growth of about **+0.7 CI per chapter** (slower than World 4's jump, faster than the 41–300 plateau). Each world starts with a dip (tutorial of the new mechanic) and ends higher than the last.

| World | Levels | Chapter avg CI (start → end) | Normal | Hard | Very hard / boss | Breather floor | Mechanic kinds per normal level |
|---|---|---|---|---|---|---|---|
| 1–3 | 1–300 | 29 → 53 (measured) | | | | | 0 |
| 4 | 301–400 | 52 → 63 (measured) | | | | | 1.9 |
| 5 | 401–500 | 66 → 70 | 64 | 72 | 78–84 | 50 | 2.4 |
| 6 | 501–600 | 69 → 73 | 67 | 75 | 80–86 | 53 | 2.6 |
| 7 | 601–700 | 72 → 76 | 70 | 78 | 82–88 | 55 | 2.9 |
| 8 | 701–800 | 75 → 79 | 73 | 81 | 85–90 | 57 | 3.2 |
| 9 | 801–900 | 78 → 82 | 76 | 84 | 87–92 | 59 | 3.5 |
| 10 | 901–1000 | 81 → 86 | 79 | 87 | 89–95; Level 1000 ≈ 95 | 61 | 3.8 |

**Raised on 2026-12-05:** closed testers found Levels 1–150 too easy. Those levels are released and can't change, so the curve from 401 was raised by about 4 points (floors by 5) and World 5 uses deeper chains, tighter openings and more mechanics per level. The earlier curve was 62 → 66 for World 5 up to 77 → 82 for World 10.

Rules for every new level:

- **Grow through rules and depth, not size.** Arrow count stays about 40–70 for normal levels (≤ 22×16); only named bosses go bigger.
- **A wider sawtooth:** in each chapter, at least 4 levels sit 8+ points below the chapter average (the breathers), and the hard/boss levels stay 8–15 points above it.
- **Every mechanic tutorial** sits near the breather floor, followed by two easy uses, as in World 4.
- **Search score target:** 70–80 (it barely discriminates above that; depth and rules do the rest).

## 4. In the tools

- `src/core/complexity.ts`: `complexityIndex(level, report)`, the target curve (`WORLD_TARGETS`, `complexityTarget(id)`) and `RELEASED_LEVELS = 300`. It is separate from `difficulty.ts`, so the difficulty golden files don't change, and the game never reads it.
- `npm run levels:analyze`: a **CI** column. `-- --level N` lists the CI parts and, for 401–1000, the chapter target. `-- --json` adds `complexity`.
- `tools/level-plan.json`: an entry can set `"ci": [min, max]`, and seeds outside the range are skipped. Pick the range from the target table above (for example, a normal level in Chapter 21: around `[58, 64]`).
- **Levels 1–300 are frozen:** `levels:plan` refuses to regenerate them, even with `--force`.

## 5. Next steps

1. ~~Add World 5's mechanics (portals, twins) to the rules part of `complexityIndex`~~ (done: a portal pair and a twin pair each count as one piece, each as a mechanic kind).
2. Once real play data exists (time per level, blocked taps), refit the weights.

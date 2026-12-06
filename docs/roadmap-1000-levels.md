# NEON ESCAPE — Roadmap to 1000 levels

Goal: 1000 levels that stay engaging. The main lever is **new things to think about**, not bigger boards.

## Status (2026-12-05)

- Levels 1–300: released campaign (classic arrows, one-life levels, shaped boards). **Never reorder or change**: saved progress, stars and best times are stored by level number.
- Levels 301–400 (World 4): done; ships in **1.2.0** (versionCode 4, production AdMob ads). Core Arrow (tutorial 301), walls and mirrors (311), locks and keys (326), bombs and armour (341), then mixed levels; the mechanics are interleaved (each tutorial and two easy levels come before any other use), keeping the rhythm slots. Ends on THE FINALE. On release, set `RELEASED_LEVELS` to 400.
- Levels 401–500 (World 5): in progress on branch `feature/world5`. Portals (hand-made tutorial 401) and twins (hand-made tutorial 416), mixed with every World 4 mechanic; chapters 21–25 (Gateways, Twin Lights, Wormholes, Parallel Lines, Event Horizon), named bosses at every x10. Generated from `tools/world5-plan.mjs`.
- **Harder from 401 (decided 2026-12-05):** closed testers find Levels 1–150 too easy. Released levels can't change, so the target curve for 401–1000 was raised (about +4 CI on chapter averages, +5 on floors, see [complexity-curve.md](complexity-curve.md)), and World 5 levels use higher depth floors, at most 3 free arrows at the start and two or more mechanics on almost every level. Boards stay at most 22×16 (bosses 26×19).
- Also in 1.2.0: **shield (armour) arrows are pressed and held** until the ice breaks (0.7 s, 4 crack steps, crystal sound, as in the 3D game), and **harder Daily League days** (pool 7: one challenge each from levels 33–100, 101–300 and 302–400 with mechanics; still 3 a day, league scoring unchanged).

## The plan in short

1. **Complexity grows through rules and depth, not board size.** The score plateaued from level 41 to 300 (45 → 53) because only boards grew; World 4 fixed that with mechanics on smaller boards. Keep doing that to 1000 (see [complexity-curve.md](complexity-curve.md)).
2. **One new mechanic per world, then mixed** with the earlier ones: mechanic kinds per normal level grow from 1.9 (World 4) to ~3.6 (World 10).
3. **Normal boards stay 40–70 arrows, at most 22×16**; only named bosses go bigger.
4. **A real sawtooth** in each chapter, a tutorial dip at each world start, a named boss every 20 levels.
5. **100 levels per update**, about 4–6 weeks per world: World 5 around January 2027, Level 1000 around autumn 2027 (estimate).

### Open decisions

- Curved (snake) arrows for World 7: yes (core rule change: solver, renderer, validation) or the fallback (colour gates, one-way cells)?
- A remove-ads purchase (needs Google Play Billing and a listing update)?
- What comes first after 1.2.0. Recommended: **crowns** (cheap, adds replay value to the 400 existing levels), then the generator speed-up and World 5.

## 1. Worlds of 100 levels

Each world has its own name, palette or background, and 1–2 signature mechanics:

| World | Levels | Main idea |
|---|---|---|
| 1–3 | 1–300 | Classic arrows (released) |
| 4 | 301–400 | Core, walls and mirrors, locks and keys, bombs and armour, mixed |
| 5 | 401–500 | Portals and twins (two linked arrows that move together); the Neon Gallery launches |
| 6 | 501–600 | Fuses (an arrow must leave within N moves) mixed with shields (hold to break) |
| 7 | 601–700 | Curved arrows (if approved: core rule change), else colour gates and one-way cells |
| 8 | 701–800 | Rotating arrows (turn 90° whenever a neighbour leaves) |
| 9 | 801–900 | Hidden boards (arrows revealed as you clear) |
| 10 | 901–1000 | Everything mixed, ending on a final boss board |

Most of the variety comes from combining mechanics: with 8–10 of them there are dozens of pairings, and each pairing creates new kinds of puzzles.

Rule for every new mechanic: clearing an arrow must never make a level harder (or the solver and validation must be extended to handle it), and it needs one hand-made tutorial level.

## 2. Rhythm, not only difficulty

- **Sawtooth difficulty curve:** after each hard level, 1–2 easier "breather" levels.
- **Mixed board sizes:** quick 2-minute boards between big ones. Cap most boards around 22×16 and make them harder through deeper puzzles; at 30×28+ every level becomes a chore on a phone.
- **Level types that recur in every world:**
  - one-life
  - tap-limit ("clear it in 20 taps")
  - picture boards that reveal a shape as they clear
  - symmetric boards
  - a hand-designed named boss every 20 levels

## 3. Reasons to come back to old levels

- **Mastery goals:** a 4th "crown" for beating a level within a tap or time target, so players replay levels they already finished.
- **Tap-based stars on Core levels:** 3 stars for freeing the core in close to the fewest possible taps.
- **Star gates:** a new world needs a certain number of stars.
- **Per-mechanic achievements and a collection page** (mirrors mastered, cores freed…).
- **Daily League and weekly events** using the newest mechanics, so players at Level 1000 still get fresh puzzles. Pool 7 (1.2.0) already uses Levels 33–400 including walls, mirrors, locks, bombs and shields (never a Core Arrow). Each new world can add a band through a new pool version; never change a pool already in use.

## 3b. Lessons from competitors (see [competitor-research-2026-11.md](competitor-research-2026-11.md))

The genre leaders (Lessmore, Oakever, Easybrain: 100M+ installs each) win on volume, a daily habit and collections, not on new rules. Players complain about repeated levels around level 300, tap precision on dense boards, and ads after every level.

- **Neon Gallery:** each 20-level chapter lights up one neon picture (the shaped boards are the pictures), with a Gallery screen to collect them.
- **Daily calendar + monthly trophy** next to the Daily League, with missed days playable later.
- **Seasonal event packs** (30–50 levels, for example "Neon Winter") every 1–2 months, announced through Google Play LiveOps event cards. These need a production release.
- **Tap precision:** cap new boards around 22×16, never count a pan or pinch as a tap, and consider a larger touch target. Long-press path preview: test later.
- **Keep the light ad load** (an interstitial at most every 8 levels) and say so in the listing.
- **Pattern novelty:** besides the near-duplicate check, score how new a level's *pattern* is, so players don't see rehashed boards.
- **Curved arrows** are the only big mechanic the market has that we don't. They change core rules (solver, renderer, validation), so they need a decision before World 7.

## 4. Producing 1000 levels

- **Generator improvements before World 5:**
  - place special pieces (mirrors, portals) where arrows actually point, instead of at random
  - fewer wasted attempts and fewer improvement steps on large boards
  - one level per CPU core, without running other heavy jobs at the same time

  Target: a few minutes per level, so 100 levels is an overnight run. (Chapter 17 showed the cost of untuned settings: one big mirror board took 73 minutes.)
- **A quality score per level:** readability, how much each mechanic matters (e.g. share of arrows a mirror turns), novelty versus earlier levels, and no near-duplicates. Most of this already exists in the tests; extend it per mechanic.
- **Hand-design tutorials and bosses, generate the rest** (same split as Levels 1–340).
- **Tests that don't hard-code the level count** ("300", "340"), so adding levels stops breaking many tests.

## 5. Release in updates

- **Ship 100 levels per update** (one world): a regular reason to reopen the app and new store listings, and each world is tested before the next is built.
- Level order is final once released, so smaller batches are safer.

## Next steps

1. ~~Finish 301–400~~ (done, ships in 1.2.0).
2. World 5 (401–500): portals and twins (in progress, branch `feature/world5`); the Neon Gallery still to do.
3. Tap-based stars and crowns (cheap, adds replay value to every level, old ones included).
4. Generator improvements: place portals and mirrors where arrows point (today random placement plus a minimum share), fewer wasted attempts.
5. Then, in priority order: daily calendar + monthly trophy, seasonal event packs (after production access), remove-ads purchase if approved, tests that don't hard-code level counts.

# NEON ESCAPE: competitor research (2026-11-30)

The goal: learn from other "tap an arrow, it leaves if its path is clear" games before planning levels 401–1000. This builds on [roadmap-1000-levels.md](roadmap-1000-levels.md).

## 1. The market

- **This is now a top-chart genre.** Three titles have 100M+ Google Play downloads, and in 2026 they sat in the global top-10 download charts.
- **Google Play search for "arrows puzzle escape" shows 20+ near-identical clones.** Several are labelled AI-made. Being "another arrow game" is not enough: we need a clear difference.

| Game | Developer | Play installs | Rating | What it adds |
|---|---|---|---|---|
| Arrows – Puzzle Escape | Lessmore GmbH | 100M+ | 4.7 (2.3M) | "Thousands of handcrafted levels"; hearts; hints; no timer; boards form **shapes/animals** ("the animal is set free"); daily challenge with an archive of past days; Play Store events |
| Amaze GO! | Oakever Games | 100M+ | 4.9 (648K) | Hearts; long-press "Guidance" shows directions; pinch-zoom on big boards; seasonal events ("Make Way for Thanksgiving"); also on PC (Play Games) |
| Arrow Puzzle: Tap Puzzle Games | Easybrain | 100M+ | 4.9 (1.75M) | Hearts; hints; **daily challenges + monthly trophies**; **tournaments with leaderboard**; spin-off *Arrow Puzzle 3D* (arrows on a cube, 1M+) |
| Tap Arrows Gallery | Azur Games | 1M+ | 3.7 | Clearing arrows **reveals a hidden picture**; gallery to collect; daily goals unlock a "secret level"; **50-level seasonal packs** ("Season of wonders") |
| Arrow Curve / Arrow Fever | Arrow Jam Go / Supercent | small | n/a | **Curved (snake) arrows**; ~600 pictures to collect; 4,000–7,000 levels |
| Unpuzzle | Hypercell | n/a | n/a | 3D blocks + "car out" parking variant; bombs and hammers; offer bundles up to $89.99 |

## 2. What they all do

1. **The same core loop:** a level takes ~20 seconds to a few minutes; hearts (a wrong tap costs one); hints; no timer.
2. **Volume over novelty.** "Thousands of levels". Almost nobody adds new rules, and the levels are mostly generated.
3. **A daily habit:** a daily challenge, often a calendar with a monthly trophy and an archive of past days.
4. **Collection meta:** boards that form pictures/animals, a gallery of revealed images, trophies.
5. **Live events:** every top title uses Google Play **"Events & offers" cards** (seasonal level packs, tournaments). Google promotes these for free on the store page.
6. **Monetization:** an interstitial ad after (almost) every level, rewarded ads for an extra heart or a restart, and a remove-ads purchase.

## 3. What players complain about (our opportunities)

| Complaint (from Play reviews) | Who | NEON ESCAPE today | Action |
|---|---|---|---|
| "Ads after each and every game" | Easybrain, Amaze GO, Unpuzzle | Interstitial at most every **8** levels | Keep it. Say it in the store listing ("few ads"). |
| "Arrows too close, I hit the wrong one / taps go through" | Easybrain (2D and 3D), Amaze GO | Thin adaptive arrows on boards up to 38×30 | **Cap new boards around 22×16** (roadmap already says this); make sure a pan or pinch never counts as a tap; add a larger touch target or snap to the nearest arrow. |
| "By level 315 they've rehashed the same games" | Amaze GO | Near-duplicate check in validation | New mechanics per world (our plan) is exactly the answer. Also add a **pattern-novelty** score, not only near-duplicate boards. |
| "Tournament is fake, all players are bots" | Easybrain | Offline league with transparent targets | Stay honest: keep targets transparent and don't show fake players. |
| Bugs: level won't advance, daily goals not counting | Lessmore, Azur | Strong tests and golden files | Keep it. Quality is a real advantage in this genre. |
| Praise: "arrows don't hurt if you release two crossing ones at the same time", "every level solvable", "no evil timer" | Lessmore | Every level is timed (best times), and there are one-life levels | Keep timing as a **personal best**, never a fail condition. Make sure one-life levels stay rare and marked. |

## 4. Where NEON ESCAPE is already different

- **New mechanics** (Core, mirrors, locks and keys, bombs and armour). None of the big three does this. It is our strongest position against "rehashed levels".
- **Neon identity**, while every competitor is minimalist white/pastel.
- **A light ad load** and a fully offline game.
- **Daily League with tiers.** Competitors have a daily challenge, but few have a league.

## 5. Ideas to borrow for levels 401–1000

Ranked by value for effort.

1. **Neon gallery (collection meta).** Each 20-level chapter lights up one neon sign or constellation picture, and the shaped boards *are* the pictures (like Lessmore's animals and Azur's gallery). A Gallery screen shows them all, which gives a visible reason to finish chapters. Reuses the existing shaped boards and needs no rule changes.
2. **Daily calendar + monthly trophy** (Easybrain), on top of the Daily League: one puzzle per day, a monthly calendar where missed days can be played later, and a trophy for a full month. It gives players at level 1000 endless content, and the levels can be generated.
3. **Seasonal 30–50-level event packs** (Azur, Oakever): for example "Neon Winter" in December, using the newest mechanic with themed shapes. Publish each pack as a **Google Play LiveOps event card** (Play Console → Promotional content). Note: this needs a **production** release; closed testing can't use it.
4. **Curved/bent arrows** (Arrow Curve, Arrow Fever, Lessmore's shape arrows): the only big mechanic the market has that we don't. An arrow covers several cells along a bent path and leaves following its head. This **changes core rules** (solver, renderer, validation), so it needs your decision; it's a candidate world (e.g. World 6 or 7).
5. **More short "breather" boards.** The leaders' median level is ~20 seconds. Mixing in quick boards also makes 1000 levels cheaper to produce. This matches the sawtooth curve in the roadmap.
6. **Guidance on long-press** (Amaze GO): show an arrow's path before tapping. It costs nothing, reduces "wrong tap" frustration on big boards, and works with the existing Hint and Reveal.
7. **3D / cube spin-off** (Easybrain *Arrow Puzzle 3D*, Unpuzzle): a separate app, not part of 1000 levels. There is already a `NeonEscape3D` folder, so this is worth keeping in mind as a second title.
8. **Tournaments or online leaderboards:** skip for now. They need a backend and accounts, and players call them fake when bots are used.

## 6. Suggested update to the roadmap worlds

Same structure as the roadmap. Changes are in bold.

| World | Levels | Main idea |
|---|---|---|
| 5 | 401–500 | Portals and twins + **Gallery meta launches** |
| 6 | 501–600 | Fuses and armour |
| 7 | 601–700 | **Curved arrows** (if approved), else colour gates and one-way cells |
| 8 | 701–800 | Rotating arrows |
| 9 | 801–900 | Hidden boards |
| 10 | 901–1000 | Everything mixed, final boss |
| Always on | — | **Daily calendar + monthly trophy; seasonal event packs every 1–2 months** |

## Sources

- Google Play listings (read 2026-11-30, region RO): [Arrows – Puzzle Escape](https://play.google.com/store/apps/details?id=com.ecffri.arrows), [Amaze GO!](https://play.google.com/store/apps/details?id=com.oakever.arrows), [Arrow Puzzle (Easybrain)](https://play.google.com/store/apps/details?id=com.easybrain.arrow.puzzle.game), [Arrow Puzzle 3D](https://play.google.com/store/apps/details?id=com.easybrain.arrow.puzzle3d), [Tap Arrows Gallery](https://play.google.com/store/apps/details?id=com.tap.arrows)
- [Unpuzzle on the App Store](https://apps.apple.com/ag/app/id1596319487?l=en-gb)
- Genre reports (vendor or marketing sources, treat the numbers as rough): [Emhance genre breakdown](https://www.emhance.ai/blog/arrow-puzzle-genre-breakdown-report), [Business of Games, May 2026 charts](https://businessofgames.icartic.com/p/what-dominated-global-charts-in-may26), [Arrow Jam Go, best arrow games 2026](https://arrowjamgo.com/blog/best-arrow-puzzle-games-2026), [Shutter Games](https://shuttergames.com/blogs/why-arrow-escape-maze-games-are-trending-android-ios)

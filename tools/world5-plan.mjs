// Builds the World 5 entries (Levels 401–500) of tools/level-plan.json.
// Run: node tools/world5-plan.mjs   (replaces any entries 401–500 already in the plan).
//
// World 5 adds portals (401) and twins (416), mixed with every World 4
// mechanic. After closed testers found the early campaign too easy, World 5
// is harder than World 4 by design (docs/complexity-curve.md): boards stay
// at most 22×16 for normal and hard levels (bosses 26×19), but openings are
// tighter (2–3 free arrows), dependency chains deeper and almost every level
// combines two or more mechanics. Each entry's `ci` floor keeps it above the
// raised target curve.
import fs from 'node:fs';

const FILE = new URL('./level-plan.json', import.meta.url);

/** Board presets: [rows, cols, arrow length, min mean length, deepen, maxFreeShare, minLongRange]. */
const BOARD = {
  s: { rows: 18, cols: 13, length: 20, minMeanLength: 6, deepen: 3000, maxFreeShare: 0.2, minLongRange: 0.5, attempts: 20, refineSteps: 80 },
  m: { rows: 22, cols: 16, length: 22, minMeanLength: 6.5, deepen: 4000, maxFreeShare: 0.22, minLongRange: 0.45, attempts: 20, refineSteps: 80 },
  l: { rows: 26, cols: 19, length: 24, minMeanLength: 6.5, deepen: 4000, maxFreeShare: 0.18, minLongRange: 0.5, attempts: 16, repairRounds: 3000, refineSteps: 30, curl: 0.2 },
};

/**
 * Difficulty by role: search score, depth range per board, opening cap, CI
 * floor. Depth floors sit above World 4's for the same board (18×13: 12 →
 * 14–16, 22×16: 18 → 20–22, bosses 26×19 at World 4's 30×22 floor); deeper
 * than that the generator rarely finds a 22×16 board. The CI floors keep
 * every level on or above the raised curve.
 */
const ROLE = {
  tutorial: { score: [45, 100], depth: { s: [8, 200] }, maxFree: 3, ci: [44, 100] },
  easy: { score: [55, 100], depth: { s: [14, 200], m: [18, 200] }, maxFree: 3, ci: [52, 100] },
  normal: { score: [62, 100], depth: { s: [16, 200], m: [20, 200] }, maxFree: 3, ci: [60, 100] },
  hard: { score: [68, 100], depth: { s: [18, 200], m: [22, 300] }, maxFree: 3, ci: [66, 100] },
  boss: { score: [72, 100], depth: { l: [30, 300] }, maxFree: 4, ci: [72, 100] },
};

/** Mechanic sets, scaled by board (small boards get fewer pieces). */
const MECH = {
  portals: { s: { portals: 2, minPortalShare: 0.08 }, m: { portals: 3, minPortalShare: 0.08 }, l: { portals: 4, minPortalShare: 0.08 } },
  twins: { s: { twins: 3 }, m: { twins: 4 }, l: { twins: 5 } },
  core: { s: { core: [0.45, 0.65] }, m: { core: [0.5, 0.7] }, l: { core: [0.6, 0.85] } },
  mirrors: { s: { mirrors: 5, walls: 1, minTurnedShare: 0.08 }, m: { mirrors: 7, walls: 2, minTurnedShare: 0.08 }, l: { mirrors: 9, walls: 3, minTurnedShare: 0.08 } },
  locks: { s: { locks: 3 }, m: { locks: 4 }, l: { locks: 4 } },
  bombs: { s: { bombs: 3 }, m: { bombs: 3 }, l: { bombs: 4 } },
  armor: { s: { armor: 2 }, m: { armor: 3 }, l: { armor: 4 } },
};

/*
 * The 100 levels: [board, role, mechanics, extra]. Board 't' marks a
 * hand-designed tutorial (kept here for the rhythm, not generated). Rhythm per chapter of 20,
 * as in World 4: one-life on x5 and x15, hard on x4, x7, x13, x16, x19, a
 * named boss on x10 and x20, breathers (easy) right after each boss and
 * tutorial. 401 and 416 are the tutorials of portals and twins; neither is
 * used before its tutorial and two easy levels.
 */
const L = [];
const add = (board, role, mechs, extra = {}) => L.push({ board, role, mechs, extra });

// Chapter 21 · Gateways (401–420): portals arrive.
add('t', 'tutorial', ['portals'], { tutorial: 'portals' }); // 401
add('s', 'easy', ['portals']); // 402
add('s', 'easy', ['portals']); // 403
add('m', 'hard', ['portals', 'mirrors']); // 404
add('s', 'normal', ['portals', 'locks'], { lives: 1 }); // 405
add('m', 'normal', ['portals', 'bombs', 'armor']); // 406
add('m', 'hard', ['portals', 'core']); // 407
add('s', 'normal', ['portals', 'locks']); // 408
add('m', 'normal', ['portals', 'mirrors']); // 409
add('l', 'boss', ['portals', 'mirrors', 'locks'], { name: 'THE GATEWAY' }); // 410
add('s', 'easy', ['portals', 'armor']); // 411
add('m', 'normal', ['portals', 'core']); // 412
add('m', 'hard', ['portals', 'locks', 'bombs']); // 413
add('m', 'normal', ['portals', 'mirrors']); // 414
add('s', 'normal', ['portals', 'bombs'], { lives: 1 }); // 415
add('t', 'tutorial', ['twins'], { tutorial: 'twins' }); // 416
add('s', 'easy', ['twins']); // 417
add('s', 'easy', ['twins']); // 418
add('m', 'hard', ['portals', 'core', 'locks']); // 419
add('l', 'boss', ['portals', 'mirrors', 'bombs', 'armor'], { name: 'THE RIFT' }); // 420

// Chapter 22 · Twin Lights (421–440): twins join in.
add('s', 'easy', ['twins', 'portals']); // 421
add('m', 'normal', ['twins', 'locks']); // 422
add('m', 'normal', ['twins', 'mirrors']); // 423
add('m', 'hard', ['twins', 'portals', 'bombs']); // 424
add('s', 'normal', ['twins', 'armor'], { lives: 1 }); // 425
add('m', 'normal', ['twins', 'core']); // 426
add('m', 'hard', ['twins', 'portals', 'mirrors']); // 427
add('m', 'normal', ['twins', 'bombs']); // 428
add('m', 'normal', ['portals', 'locks', 'armor']); // 429
add('l', 'boss', ['twins', 'portals', 'locks'], { name: 'THE MIRROR TWINS' }); // 430
add('s', 'easy', ['twins', 'mirrors']); // 431
add('m', 'normal', ['twins', 'portals']); // 432
add('m', 'hard', ['twins', 'core', 'bombs']); // 433
add('m', 'normal', ['portals', 'mirrors', 'armor']); // 434
add('s', 'normal', ['twins', 'locks'], { lives: 1 }); // 435
add('m', 'hard', ['twins', 'portals', 'locks']); // 436
add('m', 'normal', ['twins', 'mirrors', 'armor']); // 437
add('m', 'normal', ['portals', 'core']); // 438
add('m', 'hard', ['twins', 'portals', 'bombs', 'armor']); // 439
add('l', 'boss', ['twins', 'portals', 'mirrors', 'core'], { name: 'THE BINARY STAR' }); // 440

// Chapter 23 · Wormholes (441–460).
add('s', 'easy', ['portals', 'locks']); // 441
add('m', 'normal', ['twins', 'portals', 'armor']); // 442
add('m', 'normal', ['portals', 'mirrors', 'bombs']); // 443
add('m', 'hard', ['twins', 'locks', 'bombs']); // 444
add('s', 'normal', ['portals', 'mirrors'], { lives: 1 }); // 445
add('m', 'normal', ['twins', 'core', 'armor']); // 446
add('m', 'hard', ['portals', 'core', 'mirrors']); // 447
add('m', 'normal', ['twins', 'portals', 'locks']); // 448
add('m', 'normal', ['portals', 'bombs', 'armor']); // 449
add('l', 'boss', ['portals', 'locks', 'bombs', 'armor'], { name: 'THE WORMHOLE' }); // 450
add('s', 'easy', ['twins', 'bombs']); // 451
add('m', 'normal', ['portals', 'mirrors', 'locks']); // 452
add('m', 'hard', ['twins', 'portals', 'core']); // 453
add('m', 'normal', ['twins', 'mirrors', 'bombs']); // 454
add('s', 'normal', ['twins', 'portals'], { lives: 1 }); // 455
add('m', 'hard', ['portals', 'locks', 'armor', 'bombs']); // 456
add('m', 'normal', ['twins', 'locks', 'armor']); // 457
add('m', 'normal', ['portals', 'core', 'bombs']); // 458
add('m', 'hard', ['twins', 'portals', 'mirrors', 'locks']); // 459
add('l', 'boss', ['twins', 'portals', 'core', 'bombs'], { name: 'THE SINGULARITY' }); // 460

// Chapter 24 · Parallel Lines (461–480).
add('s', 'easy', ['twins', 'armor']); // 461
add('m', 'normal', ['twins', 'portals', 'mirrors']); // 462
add('m', 'normal', ['portals', 'locks', 'bombs']); // 463
add('m', 'hard', ['twins', 'core', 'mirrors']); // 464
add('s', 'normal', ['portals', 'armor', 'locks'], { lives: 1 }); // 465
add('m', 'normal', ['twins', 'portals', 'bombs']); // 466
add('m', 'hard', ['twins', 'portals', 'locks', 'armor']); // 467
add('m', 'normal', ['portals', 'mirrors', 'core']); // 468
add('m', 'normal', ['twins', 'locks', 'bombs']); // 469
add('l', 'boss', ['twins', 'mirrors', 'locks', 'bombs', 'armor'], { name: 'THE PARALLAX' }); // 470
add('s', 'easy', ['portals', 'bombs']); // 471
add('m', 'normal', ['twins', 'portals', 'core']); // 472
add('m', 'hard', ['portals', 'mirrors', 'locks', 'bombs']); // 473
add('m', 'normal', ['twins', 'mirrors', 'locks']); // 474
add('s', 'normal', ['twins', 'portals', 'armor'], { lives: 1 }); // 475
add('m', 'hard', ['twins', 'portals', 'core', 'armor']); // 476
add('m', 'normal', ['portals', 'locks', 'mirrors']); // 477
add('m', 'normal', ['twins', 'bombs', 'armor']); // 478
add('m', 'hard', ['twins', 'portals', 'mirrors', 'bombs']); // 479
add('l', 'boss', ['twins', 'portals', 'locks', 'core'], { name: 'THE ECLIPSE' }); // 480

// Chapter 25 · Event Horizon (481–500).
add('s', 'easy', ['twins', 'portals', 'locks']); // 481
add('m', 'normal', ['portals', 'mirrors', 'armor', 'bombs']); // 482
add('m', 'normal', ['twins', 'core', 'locks']); // 483
add('m', 'hard', ['twins', 'portals', 'mirrors', 'armor']); // 484
add('s', 'normal', ['twins', 'portals', 'bombs'], { lives: 1 }); // 485
add('m', 'normal', ['portals', 'core', 'locks']); // 486
add('m', 'hard', ['twins', 'portals', 'locks', 'bombs']); // 487
add('m', 'normal', ['twins', 'mirrors', 'armor', 'bombs']); // 488
add('m', 'normal', ['twins', 'portals', 'core']); // 489
add('l', 'boss', ['twins', 'portals', 'mirrors', 'locks', 'bombs'], { name: 'THE EVENT HORIZON' }); // 490
add('s', 'easy', ['twins', 'portals', 'mirrors']); // 491
add('m', 'normal', ['portals', 'locks', 'bombs', 'armor']); // 492
add('m', 'hard', ['twins', 'portals', 'core', 'mirrors']); // 493
add('m', 'normal', ['twins', 'locks', 'armor']); // 494
add('s', 'normal', ['portals', 'mirrors', 'bombs'], { lives: 1 }); // 495
add('m', 'hard', ['twins', 'portals', 'mirrors', 'locks', 'armor']); // 496
add('m', 'normal', ['twins', 'portals', 'bombs', 'armor']); // 497
add('m', 'normal', ['portals', 'core', 'mirrors', 'bombs']); // 498
add('m', 'hard', ['twins', 'portals', 'locks', 'bombs', 'armor']); // 499
add('l', 'boss', ['twins', 'portals', 'core', 'mirrors', 'locks', 'bombs', 'armor'], { name: 'THE NEW WORLD' }); // 500

if (L.length !== 100) throw new Error(`expected 100 entries, got ${L.length}`);

const entries = L.map((spec, i) => {
  const id = 401 + i;
  const tutorial = spec.board === 't';
  const sizeKey = tutorial ? 's' : spec.board;
  const board = tutorial
    ? { rows: 13, cols: 10, length: 14, minMeanLength: 5, deepen: 2000, maxFreeShare: 0.25, minLongRange: 0.4, attempts: 30 }
    : BOARD[spec.board];
  const role = ROLE[spec.role];
  const mechanics = {};
  for (const m of spec.mechs) Object.assign(mechanics, tutorial ? { portals: { portals: 2, minPortalShare: 0.2 }, twins: { twins: 2 } }[m] : MECH[m][sizeKey]);
  const tier = spec.role === 'boss' ? 'very hard' : spec.role === 'hard' ? 'hard' : undefined;
  const label = spec.extra.tutorial ? `tutorial of ${spec.extra.tutorial}` : spec.extra.name ? `${spec.extra.name}, a World 5 boss` : `${spec.role} level`;
  return {
    id,
    fill: true,
    arrows: [1, 999],
    turns: 6,
    bend: 0.4,
    maxStraight: 5,
    minLength: 4,
    minCoverage: 0.98,
    maxShortShare: 0.2,
    curl: 0.15,
    ...board,
    score: role.score,
    depth: role.depth[sizeKey],
    maxFree: role.maxFree,
    ci: role.ci,
    revision: 1,
    ...mechanics,
    ...(tier ? { tier } : {}),
    ...(spec.extra.lives ? { lives: spec.extra.lives } : {}),
    ...(spec.extra.name ? { name: spec.extra.name } : {}),
    note: `World 5, ${label}: ${spec.mechs.join(', ')}`,
    seeds: Array.from({ length: 40 }, (_, k) => 50000 + i * 100 + k),
  };
});

// The tutorials (401, 416) are hand-designed level files, not generated.
const generated = entries.filter((e, i) => !L[i].extra.tutorial);
const plan = JSON.parse(fs.readFileSync(FILE, 'utf8')).filter((e) => e.id < 401 || e.id > 500);
fs.writeFileSync(FILE, JSON.stringify([...plan, ...generated], null, 1) + '\n');
console.log(`World 5: ${generated.length} entries written to tools/level-plan.json`);

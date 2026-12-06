import { levelFromMap } from './levelMap';

/** Level 499 — World 5, hard level: twins, portals, locks, bombs, armor (peel generator), generated from tools/level-plan.json (seed 119900, attempt 71), score 77 (Very hard). */
export default levelFromMap(
  499,
  [
    'y< y  y  y  y  y  z< z  z  z  z  z  A< A  B< B',
    'L  L  L  L  @0 y  C^ D< D  D  D  z  z  z  @1 B',
    'L  E^ F< F  F  y  C  G^ H^ J  J  J  J  J  J  B',
    'L  E  E  E  F  y  C  G  H  J  P  P  Q  I^ J  B',
    'L  K  K  @2 F  y  C  G  G  Jv O  P  Q  I  J  B',
    'L  Kv U  U  U  U  C  C  C  C  O  P  Q  I  B  B',
    'Lv M< M  M  M  U  X  X  X  C  O  P  Q  I  B  N^',
    'c  c  c  c  M  U  X  a  a  C  Ov Pv Qv I  B  N',
    'c  W  W  c  M  U  X  R^ a  S  S> T  T  T> B  N',
    'c  W  W  c  M  U  X  R  a  S  S  T  V  V  B  N',
    'c  W  W  c  M  Uv X  R  a  S  S  T  g  V  B  V^',
    'c  W< W  c  M  X< X  a< a  @0 b  T  g  V  B  V',
    'c  d  e  e  e  e  e  b< b  b  b  g  g  V  V  V',
    'cv dv e  e  e> k  f  f  f  f  f> gv h  h> V  V',
    'k  k  k  k  k  k  f  h  h  h  h  h  h  i^ V  V',
    'k  k  k  k  k  k  f  @2 f  l  l  l  x  i  i  j^',
    'q  q  q  k< k  k  f  f  f  s  s  lv x  i  i  j',
    'q  @1 q  q  q  q  w  w  s  s  n  t  x  o  o  j',
    'q  m^ p  r  r  q  q  w  s  n^ n  t  x  u  ov j',
    'q  m  pv m  r  v  q  w  s  n  n  t  x  u  j  j',
    'qv m  m  m  rv v  q  w  sv t< t  t  x  u  j  u^',
    'v< v  v  v  v  v  q  w  w  w  w  w> xv u  u  u',
  ],
  { revision: 1, tier: 'hard', curls: true, bombs: ['l', 'F', 'W'], armored: ['m', 'p', 'y'], twins: [['a', 'C'], ['k', 'Q'], ['o', 'J'], ['S', 'X']], locks: { F: 'U', L: 'f', M: 'e', W: 'P' } },
);

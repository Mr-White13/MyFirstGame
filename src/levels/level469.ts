import { levelFromMap } from './levelMap';

/** Level 469 — World 5, normal level: twins, locks, bombs, generated from tools/level-plan.json (seed 56811, attempt 10), score 74 (Very hard). */
export default levelFromMap(
  469,
  [
    'w< w  w  w  x< x  y  y  y  y  y  y> z  z  z  z>',
    'A^ A  A  w  B^ x  y  C< C  C  C  D< D  E^ F^ K',
    'A  A  w  w  B  x  y  G  G  G  G  G> D  E  F  K',
    'A  A  w  x  x  x  y  G  H^ I< I  I  D  E  F  K',
    'A  A  w  x  J< J  y  G  H  H  H  H  D  E  F  Kv',
    'Q  Q  w  x  x  J  y  y  y  L< L  M^ D  E  F  F',
    'Q  Q  w  V  x  J  N^ J  y  O^ L  M  D  D  D  D',
    'Q  Q  w  V  x  J  N  J  y  O  L  M  P  P  P> D',
    'Qv Q  R^ V  x  J  J  J  y  O  L  M  P  S< S  D',
    't  Q  R  V  x  x  x  x  x  O  L  M  P  P  P  D',
    't  Q  R  V  O  O  O  O  O  O  L  L  L  L  L  L',
    't  t  R  V  O  O  T^ U  U  U  U> h  h  h  h  h',
    'e  t  R  V  V> O  T  U  a  a  a  a> b  b  b  h',
    'e  t  R  R  R  R  T  c  c  c  c  c  c  c  bv h',
    'e  t  T  T  T  T  T  cv d< d  d  d  d  d  d  h',
    'ev t  T  f< f  f  f  k  k  m  n  n  g  g> d  hv',
    't  t  T  i  i  i> f  l  k  m  n  g  g  o  o  o',
    't  j^ T  f  f  f  f  l  k  m  n  g  r  o  p  p',
    't  j  T  f  q  q  l  l  kv m  n  g  r  o  s  p',
    't  j  T  T  T  q  lv m< m  m  n  n> r  ov s  pv',
    't  j  j  q< q  q  u  u  u  u  u  u  r  r> sv u',
    'tv u< u  u  u  u  u  v  v  v  v> u  u  u  u  u',
  ],
  { revision: 1, curls: true, bombs: ['f', 'j', 'O'], twins: [['a', 'P'], ['g', 'R'], ['i', 'n'], ['m', 'v']], locks: { j: 'M', l: 'O', q: 'f', U: 'T' } },
);

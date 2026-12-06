import { levelFromMap } from './levelMap';

/** Level 436 — World 5, hard level: twins, portals, locks, generated from tools/level-plan.json (seed 53507, attempt 5), score 78 (Very hard). */
export default levelFromMap(
  436,
  [
    'P  P  P  P  A< A  A  A  A  B< B  C  C  C  C> F',
    'P  D^ E  E  E  E  E  E> A  F^ B  C  G^ O  O  F',
    'P  D  D  D  H^ I< I  @0 A  F  F  J^ G  K^ O  F',
    'P  L^ Q  Q  H  H  H  H  H  H  F  J  G  K  O  F',
    'P  L  L  Q  M^ N< N  S  S  S  F  J  G  K  Ov F',
    'Pv Q< Q  Q  M  M  N  N  W  S  F  J  J  @1 F  F',
    'Y  Y  Y  Y  Y  @2 R^ N  W  Sv F  F  F  F  F  T^',
    'Y  U  U  U> Y  R  R  W  W  T  T  T  T  T  b  T',
    'Y  U  Z  Z  Y  R  R  W  V< V  V  V  V  T  b  T',
    'Y  U  Z  r  Y  R  R  Wv X  X  X  X> V  T  b  T',
    'Yv Z< Z  r  Y  a< a  a  a  g  g  g  V  T  bv T',
    'i  i  i  r  Y  Y  Y  Y  Y  g  e  V  V  T  T  T',
    'i  q  d  r  r  r  r  r  r  g  e  c  c  c  c  c>',
    'i  q  d  d  d  d  d  d> r  g  e  c  e  e  e> f^',
    'i  q  u  l  l  w  r  r  r  g  e  e  e  p  f  f',
    'i  q  u  u  l  w  r  k  k  g  g  g  g> p  f  h^',
    'iv q  j^ u  l  w  r  m  k  k> n  n  n  p  f  h',
    'q  q  j  u  lv w  r  m  m  m> .  o  nv p  f  h',
    'q  u  u  u  @0 w  r  @2 s  o< o  o  p< p  f  h',
    'qv u  v  v  v  w  r  r> s  s> t  t  t> f  f  h',
    'u< u  vv x  v  w  w  w  w> t  t  y  @1 f  z  h',
    'x< x  x  x  y< y  y  y  y  y  y  y  z< z  z  h',
  ],
  { revision: 1, tier: 'hard', curls: true, twins: [['d', 'e'], ['E', 'G'], ['H', 'L'], ['J', 'R']], locks: { v: 'V', y: 'g', Q: 'r', Z: 'w' } },
);

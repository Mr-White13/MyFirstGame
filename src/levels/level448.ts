import { levelFromMap } from './levelMap';

/** Level 448 — World 5, normal level: twins, portals, locks (second pass: looser depth, score and CI floors), generated from tools/level-plan.json (seed 104804, attempt 9), score 78 (Very hard). */
export default levelFromMap(
  448,
  [
    'w< w  w  w  w  w  z  z  C  x  x  x> B  B  B  E',
    'y  y> z^ w  w  w  z  C  C  x  A^ @0 B  A  B  E',
    'y  H  z  z  z  z  z  C  D  x  A  A  A  A  Bv E',
    'y  H  C^ G  G  G  G  C  Dv x  x  x  x  x  c  Ev',
    'y  H  C  C  F  F> Gv C  O  O  O  O  O  @1 c  c',
    'y  Hv K  C  C  C  C  C  O  Q  Q  Q  O  O  O  c',
    'y  y  K  O  O  O  O  O  O  Q  U  Q  I  I> O  c',
    'J^ K  K  O  M  M  M  M  Q  Q  U  Q  I  V  O  c',
    'J  Kv L  L  L  L  L> Mv Q  N^ U  Q  I  V  Ov c',
    'J  S  S  S  P< P  P  N  N  N  U  Qv R^ V  V  c',
    'J  Sv J  S  T< T  P  P  P  U< U  d  R  R  V  c',
    'J  J  J  S  S  S  d  d  d  d  d  d  R  R  Vv c',
    's  s  a< a  a  a  d  @0 e  e  e  b  b  b  b> cv',
    's  d< d  d  d  d  d  e  e  k  e  e> k  k  k  k',
    's  @2 f  f  f  f> g  g  g> k  k  k  k  h  h> k',
    's  l  f  f  f  i< i  p  p  p  p  p  p  h  v  k',
    's  l  l  l  l  l  i  p  j  j  j> @1 p  h  v  kv',
    's  s  n  n  n  lv i  p  j  h  h  h  h  h  v  r',
    'm^ s  n  o  o  o  i  p  j  j  j  j  j  u  v  r',
    'm  s  n  n  n> o  i  p  u  u  u  u  u  u  v  r',
    'm  s  o< o  o  o  p< p  u  q  q  q  q> @2 v  rv',
    's< s  t  t  t  t  t  t> u  u  u  u  u  u> v  v>',
  ],
  { revision: 1, curls: true, twins: [['a', 't'], ['g', 'P'], ['u', 'S'], ['I', 'U']], locks: { d: 'o', f: 'Q', j: 'p', s: 'J' } },
);

import { levelFromMap } from './levelMap';

/** Level 476 — World 5, hard level: twins, portals, core, armor, generated from tools/level-plan.json (seed 57500, attempt 7), score 79 (Very hard). */
export default levelFromMap(
  476,
  [
    'G  G  G  A  z  z> E  E  E  E  E  A^ K  K  L  I',
    'G  B^ G  A  z  C^ E  @0 D< D  Ev A  K  @1 L  I',
    'F^ B  Gv A  z  C  C  C  H  D  A  A  K  J  L  I',
    'F  B  @2 A  z  H< H  H  H  D  A  I^ K  Jv L  I',
    'F  B  B  A  A  A  A  A  A  D  A  I  Kv L< L  I',
    'F  M^ B  B  B  B  B  B  A  A  A  I  I  I  I  I',
    'F  M  T  T  N< N  U  U  U  U  U  O^ W  W  W  W',
    'M  M  T  V  V  N  Q  Q  Q  e  U  O  S  S  S  W',
    'M  P^ T  a  V  N  Qv R^ Q  e  U  O  Sv O  S  W',
    'M  P  Tv a  V  N  N  R  Q  e  Uv O  O  O  S  W',
    'M  M  M  a  V  V> b  R  Q  e  @1 i  i  i  i  Wv',
    'X^ Y< Y  av b< b  b  R  Q  e  c  c  c  c> i  i',
    'X  d^ Y  Y  Y  Y  Y  R  R  ev c  l  l  l  h  i',
    'X  d  k  k  k  k  f  f  f  f  c  l  g  l  h  i',
    'X  d  j  j  j  k  k  s  s  fv c  l  g  g> hv iv',
    'j^ d  j  m  j  @2 kv s  c  c  c  l  l  l  l  l>',
    'j  j  j  m  j  s  s  s  c  p  p  p  p  p  p  v',
    'w  @0 m< m  j  s  c  c  c  o  o  o  o  o  p  v',
    'w  q  q  j  j  s  x  x  x  n< n  n  n  ov pv v',
    'w  q  q  r  r  s  x  t  x  x  y  y  n  n  n  v',
    'w  qv r  r  rv sv x  tv u< u  y  v< v  v  v  v',
    'w  w  w  w  w  w> x  x  x  x> y  y  y  y  y  y>',
  ],
  { revision: 1, tier: 'hard', curls: true, core: 'L', armored: ['u', 'v', 'P'], twins: [['a', 'k'], ['b', 'd'], ['C', 'Y'], ['D', 'K']] },
);

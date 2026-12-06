import { levelFromMap } from './levelMap';

/** Level 482 — World 5, normal level: portals, mirrors, armor, bombs, generated from tools/level-plan.json (seed 58108, attempt 7), score 75 (Very hard). */
export default levelFromMap(
  482,
  [
    'H  H  H  H  H  H  B  B  w< w  x  x  x  x> C  C',
    'H  H  H  H  H  H  B  E  A  w  x  /  y^ z  z> C',
    'H  F  F  F  #  B  B  E  Av w  x  y  y  z  b  C',
    'H  F  D  F  #  Bv @0 E  w  w  x  y  L  z  b  Cv',
    'H  F  Dv F  E< E  E  E  F  F> x  G^ L  z  b  M',
    'Hv F  @1 F  F  F  F  F  F  x  x  G  L  z  b  M',
    'N  N  N  N  I  I  I  I> K  K  K  G  L  J^ b  M',
    'S  S  \\  N  I  V  V  K  K  /  Kv G  Lv J  b  Mv',
    'S  N< N  N  I  V  O^ K  T  J  J  J  J  J  b  b',
    'S  S  S  S  I  V  O  K  T  @2 P  P  P  P  P> b',
    'Q  Q> /  S  I  V  V  K  T  P  P  R^ U  U  U  b',
    'S< S  S  S  I  I  V  K  Tv P  R  R  Uv /  o  b',
    'j  j  j  l  l  V< V  K  f  P  P  a  a  a> o  b',
    'j  @2 j  l  e  e  g  #  f  a  a  a  o  o  o  bv',
    'j  c^ j  l  e  h  g  #  f  a  o  o  o  d^ /  p',
    'j  c  j  l  ev h  g  g  fv a  o  d  d  d  v  p',
    'j  c  j  l  l  h  i  gv @1 a  o  o  o  o  v  p',
    'j  c  j  j  l  hv i  i  i> a  m  n  n  o  v  p',
    'jv c  c  j  l  k< k  k  k  a  m  \\  n  o  v  p',
    'r  @0 c  j  l  l  l  l> u  u  m  m> nv ov v  pv',
    'r  j  j  j  t  t  t  t  t  u  q< q  q  q  v  v',
    'r  r> t  t  t  s  s  s> tv u  u  u  u  u  u> vv',
  ],
  { revision: 1, curls: true, bombs: ['e', 'x', 'I'], armored: ['G', 'R', 'S'] },
);

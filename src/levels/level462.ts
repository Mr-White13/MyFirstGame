import { levelFromMap } from './levelMap';

/** Level 462 — World 5, normal level: twins, portals, mirrors, generated from tools/level-plan.json (seed 56104, attempt 6), score 75 (Very hard). */
export default levelFromMap(
  462,
  [
    'G  G  t  t> H  H  H  u  u> v  v  v  v  v  v> w^',
    'x^ G  y  y> H  z^ H  u  v  v  A  A  A  A> w  w',
    'x  G  y  H  H  z  H  u  u  B< B  B  B  #  w  C^',
    'G  G  y  H  z  z  H  \\  D  D  D  D  D  D> w  C',
    'G  E< E  E  E  E  H  D  D  F< F  F  F  F  w  C',
    'G  G  G  G> \\  E  H  H  H  H  H  H> \\  F  w  C',
    'M  M  M  M  M  E  L  L  L  L  L  L  b  w  w  C',
    'M  N  #  I^ M  E  L  J  J  J  @0 L  b  C  C  C',
    'M  N  #  I  M  E  L  L  L  J  J> L  b  C  K  K>',
    'M  N  I  I  @1 E  E  E  L  L  L> \\  b  C  K  C',
    'Mv N  N  N  N  N  N> E  b  b  b  b  b  C  C  C',
    'O  O  O  O  O  O> b  b  b  j  a  a  a  a  a  a',
    'O  b  b  b  b  b  b  \\  j  j  a  S  S  S  P^ a',
    'O  b  R  Q< Q  R^ h  h  j  S  S  S  P  Sv P  a',
    'O  b  R  R  R  R  c  h  j  S  d  d  P  P  P  av',
    'O  bv g  g  g  g  cv h  j  S  d  d  i  i  @0 q',
    'g  g  g  f  /  g  h  h  j  S  d  dv i  l  p  q',
    'e  e> @2 fv g< g  hv j  j  S  S  /  iv l  p  q',
    'e  m  m  m  m  m  m  jv k  k  k  l  l  l  p  q',
    'e  o  o  o  o  o  m  m  kv k  k  lv @2 p  p  q',
    'e  m< m  n< n  ov @1 m  s  s  s  s  s  p  p> qv',
    'e  e  m  m  m  m  m  m  s  r  r  r> s  s  s  s>',
  ],
  { revision: 1, curls: true, twins: [['h', 'D'], ['A', 'L'], ['C', 'M'], ['E', 'S']] },
);

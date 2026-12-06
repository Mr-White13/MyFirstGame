import { levelFromMap } from './levelMap';

/** Level 488 — World 5, normal level: twins, mirrors, armor, bombs, generated from tools/level-plan.json (seed 58701, attempt 3), score 75 (Very hard). */
export default levelFromMap(
  488,
  [
    'L  L  L  v< v  v  v  v  v  w< w  w  w  w  w  E',
    'L  A  L  L  L  L  L  L  v  x  x  x  x  x> w  E',
    'L  A  y  y  y  y  y> L  v  x  w  w  w  w  w  E',
    'z^ Av z  z  z  z  L  L  v  B^ C< C  C  C  E  E',
    'z  z  z  F  F  F  L  D  #  B  H  H  /  C  E  U',
    'F  F  F  F  G  J  L  Dv #  B  B  H  C  C  Ev U',
    'Fv G< G  G  G  J  L  R  R  H< H  H  I< I  I  U',
    'P  \\  J  J  J  J  L  R  M  M  M  M  M  M  I  U',
    'P  J^ J  K< K  K  Lv R  M  q  q  q  q  Mv I  U',
    'P  J  J  N  N> K  e  R  M  q  /  O  O  O  O> U',
    'Pv Q< Q  Q  Q  e  e  Rv M  q  O  O  S  S> U  U',
    'e  e  e  e  e  e  T  T  T> q  g  g  g  g  Uv r',
    'e  s  s  a< a  b^ T  j  /  q  d  d  #  g  g  r',
    'e  s  f  f  a  b  T  j  q  q  d  u  c< c  g  r',
    'e  s  f  a  a  b  T  j  q  \\  dv u  u  c  g  r',
    'ev s  f  f> b  b  T  j  q  q  q  \\  u  c  gv r',
    's  s  T  T  T  T  T  j  j  j  q  k  u  c  r  r',
    's  h^ T  l  l  l  l  i< i  j  q  k  u  c  r  o',
    's  h  T  l  p  p  l  m  i  jv q  kv u  u  r  o',
    's  h  T  l  l  p  lv m  m  m> q  n  n> u  r  ov',
    's  h  T  T  p< p  h  h  h  h  qv n  \\  u  r  r>',
    'sv h  h  h  h  h  h  t< t  h  h  n  n  u  u  u>',
  ],
  { revision: 1, curls: true, bombs: ['j', 'z', 'H'], armored: ['r', 'I', 'J'], twins: [['a', 'b'], ['d', 'x'], ['p', 'C'], ['E', 'O']] },
);

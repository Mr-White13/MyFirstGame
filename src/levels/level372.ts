import { levelFromMap } from './levelMap';

/** Level 372 — World 4, mixed level: mirrors and bombs, full board, long arrows, generated from tools/level-plan.json (seed 39204, attempt 4), score 71 (Very hard). */
export default levelFromMap(
  372,
  [
    'F  C  C  C  v  v  v  v  v  v> w  w  w  w  w> x^',
    'F  C  B  C  v  y  y  y  w  w  w  y  y> H  z^ x',
    'F  C  B  C  v  y  A^ y  y  y  y  y  A  H  z  x',
    'F  C  B  B> v  y  A  A  A  A  A  A  A  H  z  x',
    'F  C  C  C> v  y  D^ z  z  z  z  z  z  H  z  E^',
    'F  F  F  F> v  y  D  z  G  G  G> D  z  Hv z  E',
    'I^ J< J  J  y  y  D  D  D  D  D  D  z  z  z  E',
    'I  K  K> J  N  N  N  N  L  L  L  L  L  L  L> E',
    'I  K  N  N  N  M  M  L  L  M  M  M  M  M  M> E',
    'I  N< N  #  #  #  M  M  M  M  E  E  E  E  E  E',
    'O^ #  P  P  P  P  P> d  d  d  E  Q  Q  Q  Q  Q',
    'O  #  P  S  d  d  d  d  T  d  E  Qv R  R  R  R>',
    'O  c  P  S  S> T  T  T  T  d  E  \\  b  b  b  b',
    'O  c  P  P  T< T  U^ g  d  d  E  a  a> f  i  b',
    'O  c  c  c  c  c  U  g  d  e  e  a  a  f  i  bv',
    'O  O  O  h  \\  cv U  g  dv e  e  e  e> fv i  i',
    'j  j  j  h  m  m  U  gv l  e  o  o  o  o  o  i',
    'j  /  h< h  m  k  k  k  l  l  q  q  q  q  o  iv',
    'j  j  j> \\  m  kv s  n  n  l  l  l  l> q  o  r',
    's  s  s  s  mv s  s  /  n  n> \\  q  q  q  ov r',
    's  p< p  s  s  s  u  u  u  u  u  qv r< r  r  r',
    's  s  s> u  u  u  u  t  t  t> u  u  u  u  u  u>',
  ],
  { revision: 1, curls: true, bombs: ['e', 'H', 'P'] },
);

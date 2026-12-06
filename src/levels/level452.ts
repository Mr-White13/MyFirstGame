import { levelFromMap } from './levelMap';

/** Level 452 — World 5, normal level: portals, mirrors, locks, generated from tools/level-plan.json (seed 55127, attempt 7), score 77 (Very hard). */
export default levelFromMap(
  452,
  [
    'u^ v< v  v  v  v  v  v  w< w  w  w  x< x  y< y',
    'u  z^ A< A  A  A  v  v  #  S  @0 I  @1 x  @2 y',
    'u  z  z  z  B< B  B  B  #  S  S  I  x  x  L  y',
    'u  F  C  z  C^ D^ E< E  E  E  S  I  x  L  L  y',
    'u  Fv C  C  C  D  D  D  D  E  S  I  I  L  y  y',
    'u  u  u  u  u  G^ H  H> G  E  S  K  Iv L  /  J^',
    'h  h  h  h  u  G  G  G  G  E  S  K  K> L  .  J',
    'h  N  N  h  h  h  h  h  h  E  S  S  \\  Lv M^ J',
    'h  p  N  N  N  N  N  N> h  h  f  S  Q  Q  M  J',
    'h  p  O  O> .  P  P> R  R  h  f  S  Q  Q  M  M',
    'h  p  O  P  P  P  R  R  R  h  f  S  /  Qv b  M',
    'p  p  O  O  O  #  l  /  Rv h  f  Sv b  b  b  M',
    'p  c  c  c  c  c  l  l  l  h  f  \\  b  a  a  M',
    'p  c  d  d  T  T  T  T> l  h  f  i  b  a  a> b^',
    'p  c  c> d  d  d> g  e^ l  h  fv i  b  b  b  b',
    'p  g< g  g  g  g  g  e  l  h  h> iv @2 t  t  t',
    'p  p  p  p  p  p  e  e  l  t  t  t  t  t  /  t',
    'j  j  j  j  j> p  e  k^ l  l  l  l  l  l> m^ t',
    'j  n  n  n  n  p  e  k  @1 s  s  s  s  m  m  t',
    'j  nv o  o> j  pv e  k  s  s  r  r  s  m  @0 t',
    'j  j  j  j  j  \\  e  k  s  q  q> r  r> m  m  t',
    'e  e  e  e  e  e  e  k  s  s  s  s  s  s> m  tv',
  ],
  { revision: 1, curls: true, locks: { h: 'I', C: 'j', D: 'p', G: 'e' } },
);

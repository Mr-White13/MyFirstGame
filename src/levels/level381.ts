import { levelFromMap } from './levelMap';

/** Level 381 — World 4, mixed level: bombs and locks, full board, long arrows, generated from tools/level-plan.json (seed 39400, attempt 17), score 74 (Very hard). */
export default levelFromMap(
  381,
  [
    'w  w  w  w  w  w  C  C  s^ t  t  t  t  t  t> u^',
    'F  H  H  v  v> w  w> C  s  t  x  x  x  x  x> u',
    'F  H  D  v  y^ v  C  C  s  t  x  z  z> A  A> u',
    'F  H  D  v  y  v  C  .  s  t  t  z  A  A  B^ u',
    'F  H  D  v  v  v  C  C> s  G  t  z  A  B  B  u',
    'F  H  Dv s  s  s  s  s  s  G  G  z  A  B  u  u',
    'F  H  H  s  b  b  b  J  J  J  G  z  A  B  u  E^',
    'F  F> H  s  b  I  b  J  G^ J  G  z  A  B  E  E',
    's  H< H  s  b  Iv b  Jv G  G  G  z  z  B  B  B',
    's  s  s  s  b  b  b  N  P  P  P  P  P  P  K^ L^',
    'e  e  e  e  b  M  M> N  N  N  N> d  d  P  K  L',
    'e  R  R  e  b  M  O^ M  M  M  M  k  d  Pv K  L',
    'e  R  e  e  b  M  O  M  Q^ a  M  k  d  c  K  L',
    'e  R  R> l  b  M  O  M  Q  av M  k  d  c  K  K',
    'e  l  l  l  bv M  M  M  Q  Q  M  k  d  c  c> d^',
    'ev l  p  p  p  q  q  k  k  k  k  k  d  d  d  d',
    'l  l  p  p  p  p  q  k  f  f  g  g  g  g  g  g',
    'l  m  m  m  m  p  q  k  fv g< g  h< h  h  h  g',
    'l  m  j  j  m  p  q  k  k  k  i  i  i  i> h  g',
    'l  m  jv j  m  p  q  q  q  kv h  h  h  h  h  g',
    'lv m  m  j  mv p  n< n  q  o< o  o  o  o  o  g',
    'p< p  p  p  p  p  q< q  q  r< r  r  r  r  o  g',
  ],
  { revision: 1, curls: true, bombs: ['f', 'C', 'G', 'M'], locks: { b: 'M', e: 'G', s: 'P' } },
);

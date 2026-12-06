import { levelFromMap } from './levelMap';

/** Level 412 — World 5, normal level: portals, core, generated from tools/level-plan.json (seed 51100, attempt 13), score 75 (Very hard). */
export default levelFromMap(
  412,
  [
    'v  v  v  v  s  s  s  s  s  s  s  s  s> t  t  t>',
    'v  u< u  v  v  v  v  v  v> w  w  w> @0 t  t  x^',
    'w  w  w  w  w  w  w  w  w  w  y< y  y  .  t  x',
    'z^ L  A< A  A  A  A  A  B< B  C< C  y  y  y  x',
    'z  L  L  L  L  J  J  A  A  B  D  D  D  D> x  x',
    'z  E  E  E> L  @1 J  J  F^ B  D  D  K  K  K  G^',
    'z  E  H  H> L  M  M  J  F  B  D  D  K  K  I^ G',
    'z  E  E  E  L  M  J< J  F  B  D  D  @2 Kv I  G',
    'z  z  z  L< L  M  M  O  F  F  F  F  F  F  I  G',
    'h  h  h  h  h  h  Mv O  e  e  R  R  R  F  I  G',
    'h  b  b  N< N  h  O< O  a  e  R  P< P  F  G  G',
    'h  b  Q  Q> N  d  d  d  a  e  Rv @1 P  F  G  j',
    'h  b  Q  Q  N  d  c  d  av e  f  .  P  F  G  j',
    'h  b  b  b  b> d  c  d  e  e  f  F  F  F  G  j',
    'h  h  h  h  h  d  cv d  e  f  f  F  G  G  G  j',
    'm  m  m  m  h  d  d> @2 ev fv q  F  G  j  j  j',
    'm  l  l  m  h  q  q  q  q  q  q  F  G  j  g  g>',
    'm  l  l  m  hv q  i  i  i  i  i> @0 G  jv g  k^',
    'm  l  lv m  m  q  i  G  G  G  G  G  G  n  g  k',
    'mv l  o  o  o  q  i  p  n< n  n  n  n  n  g  g',
    'l  l  o  o  ov q  i  p  p  p  p> i  i  i  i  i',
    'q< q  q  q  q  q  i  i  i  i  i  i  r< r  r  r',
  ],
  { revision: 1, curls: true, core: 'c' },
);

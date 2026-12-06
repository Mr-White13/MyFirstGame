import { levelFromMap } from './levelMap';

/** Level 408 — World 5, normal level: portals, locks, generated from tools/level-plan.json (seed 50704, attempt 9), score 73 (Very hard). */
export default levelFromMap(
  408,
  [
    't  t  t  t  t  t  j^ k  k  k  k  k  k>',
    't  m  m  m  m  t  j  k  @0 l  l> s  s',
    't  mv n< n  m  t  @1 k  z  l  o< o  s',
    't  p< p  p  t  t  w  k  z  l  l  o  s',
    't  C  q^ p  p  q  w  k  z  r< r  o  sv',
    'tv C  q  q  q  q  w  z  z  o  o  o  A',
    'C  C  v  u< u  v^ w  z  A  A  A  A  A',
    'C  x  v  v  v  v  wv z  A  G  G  G  G',
    'C  x  x  x> B  y  y> zv A  G  I  I  I',
    'C  B  B  B  B  y  F  F  Av G  I  H  I',
    'C  Bv D  D  @0 y  y  F  F  G  I  H  I',
    'Cv @1 Dv E  E  E  E  E> Fv Gv I  Hv Iv',
    'h  h  h  c  c  c  c  d  e  g  g  g  g',
    'h  a^ h  c  b^ .  b  d  e  g  g  g  g',
    'h  a  h  c  b  b  b  d  e  g  g  g  g',
    'h  a  h  cv b  b  d< d  e  e  e> g  g',
    'h  a  h  f< f  f  f  f  f  f  g< g  g',
    'hv a  h  h  h  h  h  h  i< i  i  i  g',
  ],
  { revision: 1, curls: true, locks: { p: 'B', t: 'o', C: 'w' } },
);

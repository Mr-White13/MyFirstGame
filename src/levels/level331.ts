import { levelFromMap } from './levelMap';

/** Level 331 — World 4, locks and keys level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 34601, attempt 5), score 71 (Very hard). */
export default levelFromMap(
  331,
  [
    'm< m  m  m  m  m  y  y  y  y  y  y  y',
    'o  o  o  n^ o^ m  q  s  s  s  s  s  y',
    'p< p  o  n  o  m  q  s  q  q> r^ sv y',
    't^ p  o  o  o  m  q  q  q  r  r  y  y',
    't  p  w  w  w  w  w  w  C  r  r  y  D',
    't  p  w  u< u  u  u  w  C  C  r  y  D',
    't  p  w  v^ u  u  u  w  x^ C  C  y  D',
    't  w< w  v  v  v  w  w  x  x  C  y  D',
    't  t  t  t  t  v  w  x  z  x  C  yv D',
    'B  B  B  B  t  v  w  x  zv x  C  D  D',
    'B  A  A> Bv t  v  w  x  x  x  C  D  i^',
    't  t  t  t  t  v  w  C< C  C  C  Dv i',
    'v  v  v  v  v  v  w  w  a< a  c  c  i',
    'v  j  j  g  b^ c^ d  d  d> a  c  h  i',
    'v  j  e^ g  b  c  c  c  c  a  c  h  i',
    'v  j  e  g  b  f  f^ k  c  a  c  h  i',
    'v  j  g< g  b  f  f  k  c  c  c  hv i',
    'v  j  j> b  b  f  f  k  k> l  l  l  l>',
  ],
  { revision: 1, curls: true, locks: { C: 's', a: 'q', b: 'x' } },
);

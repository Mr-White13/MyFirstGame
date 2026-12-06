import { levelFromMap } from './levelMap';

/** Level 405 — World 5, normal level: portals, locks, generated from tools/level-plan.json (seed 50404, attempt 2), score 73 (Very hard). */
export default levelFromMap(
  405,
  [
    'f< f  f  f  f  f  i  i  i  i  i  i  i',
    'g^ h^ m  m  i^ f  i  j^ k< k  k  k  k',
    'g  h  m  .  i  f  i  j  l  l  l  @0 k',
    'g  h  m  m  i  f  i  j  l  j  lv p  k',
    'g  h  h  m  i  i  i  j  j  j  p  p  k',
    'g  m< m  m  g  g  g  g  v  n^ p  o^ p^',
    'g  g  g  g  g  v  v  v  v  n  p  o  p',
    'q^ w  w  w  w  v  r< r  s^ n  p  p  p',
    'q  q  t  t> w  v  u^ s  s  n  x  x  x',
    'v^ q  w  w  w  v  u  u  u  u  x  A  x',
    'v  w< w  v  v  v  @1 x< x  x  x  A  x',
    'v  v  v  v  y^ c  c  B  z  z  z  A  x',
    'E  E  E  E  y  d  c  B  zv x  A< A  x',
    'E  y  @0 E  y  d  c  B  B> x  x  x  x',
    'E  y  y  E  y  d  c  C< C  C  C  D< D',
    'E  @1 y  Ev y  d  c  b  a< a  b  b> D',
    'E  c^ y  y  y  dv c  b  b  b  b  D  D',
    'E  c  c  c  c  c  c  e< e  e  e  e  e',
  ],
  { revision: 1, lives: 1, locks: { h: 'A', k: 'b', m: 'D' } },
);

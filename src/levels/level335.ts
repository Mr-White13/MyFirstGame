import { levelFromMap } from './levelMap';

/** Level 335 — World 4, one-life lock level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 34500, attempt 6), score 71 (Very hard). */
export default levelFromMap(
  335,
  [
    'q  m  m  m  m  m  m> n  n  n  n  n  n>',
    'q  m  o  o  o  o  o  n  p< p  v  v  v',
    'q  m  u  u  u  u  o  n  n  p  v  x  x',
    'qv m  u  r  r> u  o  s^ p  p  v  v  x',
    'm  m  u  t  t> uv ov s  p  w  w  v  x',
    'u  u  u  s  s  s  s  s  p  w  v< v  x',
    'b  b  A  A  A  A  A  A  p  w  w  w> x',
    'b  A  A  e  z  z  z  A  p  x< x  x  x',
    'b  A  B  e  y  y> zv e  e  e  e  e  e',
    'b  Av B  e  e  e  e  e  C  C  C  C  e',
    'b  g  B  B  B  B  B> c  C  a  a> Cv e',
    'bv g  g  g  g  g  g  c  c  c  c  c> e',
    'j  j  j  j  j  j  g  f  f  f  f  f  e',
    'j  d< d  d  d  j  g  f  d  e< e  e  e',
    'j  h  h  h  d  j  g  fv d  d  i  i  i',
    'j  h  k  h  d  j  g  g  g> d  i  i  i',
    'j  h  k  hv d  d  d  d  d  d  iv i  i',
    'jv h  k  k  k  k> l  l  l  l  l  l  l>',
  ],
  { revision: 1, lives: 1, curls: true, locks: { b: 'o', m: 'u' } },
);

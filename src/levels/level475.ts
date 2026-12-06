import { levelFromMap } from './levelMap';

/** Level 475 — World 5, normal level: twins, portals, armor, generated from tools/level-plan.json (seed 57402, attempt 14), score 71 (Very hard). */
export default levelFromMap(
  475,
  [
    'k^ n  n  l  l> m  m> o  o  o  o  o  o',
    'k  n  l  l  n^ m  o  o  q  q  q  q  q',
    'k  n  l  n  n  m  ov p^ q  q  q  q  qv',
    'k  n  n  n  m  m  @0 p  p  p  p  r< r',
    'k  m  m  m  m  s< s  s  s  s  D  D  r',
    'k  k  k  u  u  u  u  u  u  s  D  r  r',
    'y  y  u  u  w  w  w  w  u  u  D  D  D',
    'y  t^ uv t  t  t  v^ wv @1 u  x  x> D',
    'y  t  t  t  v  v  v  d  d  u  x  .  D',
    'yv E  E  E  E  E  E  B  d  u  x  x  D',
    'E  E  A  A  A  e  E  B  d  u  u  x  D',
    'E  z^ A  @0 Av e  E  Bv d  C  C  C> Dv',
    'Ev z  A  c  h  e  d  d  d  C  j  j  g',
    '.  z  A  c  h  e  d  a< a  C  b^ j  g',
    'A  z  A  cv h  e  d  d  d> C  b  j  g',
    'A  z  A  A  h  e  e  e  e> C  b  j  g',
    'A  A  A  A  h  f  f  f  f> C  @1 j  gv',
    'h< h  h  h  h  f  i  i  i  i  i> j  j>',
  ],
  { revision: 1, lives: 1, curls: true, armored: ['k', 'l'], twins: [['b', 'C'], ['g', 'r'], ['q', 'x']] },
);

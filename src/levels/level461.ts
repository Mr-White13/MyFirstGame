import { levelFromMap } from './levelMap';

/** Level 461 — World 5, easy level: twins, armor, generated from tools/level-plan.json (seed 56000, attempt 1), score 71 (Very hard). */
export default levelFromMap(
  461,
  [
    'g  c  c  c  c  c  c> d  d  d  d  d> e^',
    'g  c  f< f  f  f  g^ h< h  e  e  e  e',
    'g  c  c  c  c  f  g  g  h  e  i< i  i',
    'g  j  j  j  j  j  j> g  h  e  h  k^ i',
    'g  j  g  g  g  g  g  g  h  h  h  k  i',
    'g  g  g  u  p  p  p  p  p  p  n  k  i',
    'l^ t  l  u  u  m  m  m  m> p  nv k  i',
    'l  t  l  q  u  o  o  o  o> p  p> k  i',
    'l  t  l  qv u  o  r  r> k  k  k  k  s^',
    'l  t  l  l  u  o  r  B  B  B  B  B  s',
    'l  t  t> l  u  o  r  B  s  s  s  s  s',
    'l  l  l  l  uv o  r  B  B  B  B  B  B',
    'A  A  A  o  o  o  x  x  x  x  x  x  B',
    'A  v^ A  o  x  x  x  w< w  w  w  x  B',
    'A  v  A  o  xv y^ b  b  z< z  w  x  B',
    'Av v  A  o  o  y  y  b  w  z  w  x  B',
    'a  a  A  A  o  o  y  b  w  w  w  x  Bv',
    'a  a  a  a  a  a  a> b  b  b  b  b  b>',
  ],
  { revision: 1, curls: true, armored: ['b', 'j'], twins: [['l', 'u'], ['t', 'B'], ['x', 'A']] },
);

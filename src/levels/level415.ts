import { levelFromMap } from './levelMap';

/** Level 415 — World 5, normal level: portals, bombs, generated from tools/level-plan.json (seed 51400, attempt 0), score 70 (Very hard). */
export default levelFromMap(
  415,
  [
    'g  g  g  g  g  g  v  v  v  m  f< f  f',
    'o  o  o  o  o  gv v  h^ v  m  m  i^ i',
    'o  j  j  j> o  h  h  h  v  v  m  i  i',
    'o  j  l  k^ o  h  p  p  p  v  m  q  q',
    'o  j  lv k  k  h  p  x  p  v  mv q  r',
    'o  j  j  n^ k  h  p  x  p  v  @0 q  r',
    'ov @0 n  n  k  x  x  x  pv v  q  q  r',
    't  t  t  t  t  x  v  v  v  v  qv r< r',
    't  E  E  E  t  x  v  y  s  s  s  s> z',
    'tv E  u  E  t  x  v  y  s  w  w  w  z',
    'u< u  u  E  t  x  vv y  s  wv s  w  z',
    'E  E  E  E  t  x  x> y  s  s  s  w  z',
    'E  C  C  C  t  t  y< y  z< z  z  z  z',
    'E  C  @1 C  A  A  A  A  A  A> b  b  b',
    'E  B  B> C  c  c  d  d  d  d  b  b  b',
    'E  C< C  C  a  c  d  D  D> d  b  b  b',
    'Ev a< a  a  a  c  d  D  d  d  @1 b< b',
    'c< c  c  c  c  c  dv D  D  e< e  e  e',
  ],
  { revision: 1, lives: 1, curls: true, bombs: ['e', 's', 'x'] },
);

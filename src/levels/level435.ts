import { levelFromMap } from './levelMap';

/** Level 435 — World 5, normal level: twins, locks, generated from tools/level-plan.json (seed 53414, attempt 8), score 73 (Very hard). */
export default levelFromMap(
  435,
  [
    'j  j> n  n  n  n  n  n  o  o  o  o  k^',
    'j  l^ n  m< m  q  q  n  n  n  n> ov k',
    'j  l  n  n  n  q  p  p  p  p  p  p> k',
    'j  l  k  k  k  q  q  k  k  k  k  k  k',
    'j  l  k  q< q  q  q  k  e  e  e  e  e',
    'j  j  k  k  k  k  k  k  w  w  w  w  e',
    'u  r^ s< s  s  s  y  C  w  t  t  t> e',
    'uv r  v^ x  x  x  y  C  w  w  w  w> e',
    'r  r  v  xv y^ x  y  C  z^ D  F  e  e',
    'r  A^ v  v  y  y  y  C  z  D  F  e  I',
    'r  A  B^ v  G  G  C< C  z  Dv F  e  I',
    'r  A  B  v  v  G  E^ H  z  z  Fv e  I',
    'r  A  B  B  G< G  E  H  H  H  H> e  Iv',
    'r  A  a^ b< b  b  E  h  h  h  h  e  e',
    'A  A  a  A  c^ b  E  h  d  d  h  i  e',
    'A  a  a  A  c  b  E  h  h  d  h  i  e',
    'A  A  A  A  b  b  E  E  d< d  h  i  ev',
    'f< f  f  f  g< g  g  g  h< h  h  i  i>',
  ],
  { revision: 1, lives: 1, curls: true, twins: [['g', 'E'], ['z', 'C'], ['B', 'I']], locks: { h: 'y', q: 'v', H: 'b' } },
);

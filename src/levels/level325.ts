import { levelFromMap } from './levelMap';

/** Level 325 — World 4, one-life mirror level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 32500, attempt 16), score 70 (Very hard). */
export default levelFromMap(
  325,
  [
    'q< q  q  q  q  q  r^ s< s  s  s  s  s',
    't^ u< u  u  u  q  r  r  v< v  v  r  r',
    't  w^ z  z  u  q  q  r  x  y^ v  /  r',
    't  w  w  zv u  \\  q  r  x  y  v  x^ r',
    't  #  w  \\  u  u  q  r  x  v  v  x  r',
    'A^ #  B^ D  C  C> q  r  x  x  x  x  r',
    'A  #  B  D  C  D^ q  r  r  r  r  r  r',
    'A  B  B  D  D  D  q  q  q  E< E  E  E',
    'A  a  F< F  F  F  F  /  q  d^ G< G  E',
    'A  a  a  a  a  a  a> d  d  d  b^ G  c^',
    'A  A  A  A  A  A  d  d  #  #  b  G  c',
    'j  j  g  g  g  A  A  A  A  A  G  G  c',
    'e^ j  g  f  f  f  f  /  k  A  A  i  c',
    'e  j  g  fv h  h  h  l  k  k  A  i  c',
    'e  j  g  g  g  g> hv l  l  k  A  i  i>',
    'e  j  j  j> l  l  l  l  l  k  n  n  k^',
    'e  o  o  o> lv m  m  m  m> k  \\  nv k',
    'e  o  p  p  p  p  p  p  p> k  k  k  k',
  ],
  { revision: 1, lives: 1, curls: true },
);

import { levelFromMap } from './levelMap';

/** Level 317 — World 4, walls and mirrors level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 32601, attempt 18), score 72 (Very hard). */
export default levelFromMap(
  317,
  [
    's  g  g> p  h  h  h  h> o  o  i  i  i>',
    's  g  n  p  \\  j< j  j  k^ o  i  m  m',
    's  g  n  p  p  p  p  j  k  o  i  m  m',
    's  l^ n  n  n  n  p  #  k  o  i  m  mv',
    's  l  l  l  l  nv p  #  k  ov i  m  i',
    's  s  s  s  s  s  pv #  q  q> i  i  i',
    'w  w  w  /  r^ s  s> q  q  t  t  t> z',
    'w  u^ w  w  r  \\  q  q  v^ t  y  y  z',
    'w  u  u  wv r  x  x  x> v  t  t  y  z',
    'x  x  x  x  x  x  v  v  v  C  y  y  z',
    'x  B  B  B  B  /  C  C  C  C  yv /  z',
    'x  B  .  c  B  B  C  D  D  D  D  D  zv',
    'x  c  c  c  A^ B  C  D  b  b  b  D  D',
    'c  c  A  A  A  Bv Cv D  b  b  b  #  Dv',
    'c  E  E  E> /  F  F> a  a> b  b  b  b>',
    'cv E  d  d  d^ F  a  a  b  b  e  e  f',
    'E  E  d  d  d  F  a  b  b  b  e  e  f',
    'd  d  d  d  d  F  a  b  b  b  ev f< f',
  ],
  { revision: 1, curls: true },
);

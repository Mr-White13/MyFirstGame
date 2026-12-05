import { levelFromMap } from './levelMap';

/** Level 314 — World 4, walls and mirrors level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 32303, attempt 15), score 71 (Very hard). */
export default levelFromMap(
  314,
  [
    'q< q  w  w  w  r< r  r  s< s  s  s  t^',
    'u^ q  w  v  v  v  v> r  r  /  A  s  t',
    'u  q  wv #  x  x  x  x  x  x> A  s  t',
    'u  q  u  u  y^ z  z  z  z  s  Av s  t',
    'u  u  u  b  y  z  B  t  t  s  s  s  t',
    'f  f  b  b  y  z  Bv t  t  t  t  t  t',
    'f  C  b  g  y  z  z  z  F  D  D> /  E^',
    'f  C  b  g  y  y  y  z  F  F  F> o  E',
    'f  C  b  g  c  c  c  z  \\  a  o  o  E',
    'f  Cv b  g  c  G^ c  z  a^ a  o  #  E',
    'f  f  bv g  cv G  c  z  a  a  o  #  d^',
    'e^ fv /  gv z< z  z  z  a  a  o  #  d',
    'e  l  l  l  l  l  h  h  h  h  o  d  d',
    'e  k  k  k  k  l  hv i  i> h  o  o  j^',
    'e  k  /  m  l  l  n  n  n  n  n  o  j',
    'e  k  k^ m  lv /  n  j  j  j  n  o  j',
    'e  k  k  m  m> n  n  j  p  j  nv ov j',
    'e  n  n  n  n  n  j  j  pv j  j  j  j',
  ],
  { revision: 1, curls: true },
);

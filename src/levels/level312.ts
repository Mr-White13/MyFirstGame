import { levelFromMap } from './levelMap';

/** Level 312 — World 4, walls and mirrors level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 32205, attempt 24), score 71 (Very hard). */
export default levelFromMap(
  312,
  [
    'i< i  i  i  j< j  k< k  k  k  k  k  k',
    'r  r  r  r  l^ j  j  m< m  m  m  m  n^',
    'r  o^ p< p  l  l  j  q< q  /  q  m  n',
    'r  o  o  o  o  l  j  y  q  q  q  m  n',
    'rv \\  s< s  j  j  j  y  t  t  t  t> n',
    'B  B  B  s  s  s  s  y  t  u^ n  n  n',
    'B  v^ B  w  w> x^ s  y  t  u  u  u  u',
    'B  v  B  w  z  x  /  y  y  y  y  y> u',
    'B  v  B  w  zv x  x  x  x  x  A^ u  u',
    'B  #  B  h  h  /  b  b  b  x  A  A  A',
    'Bv #  B  B  h  h  h  c  b  x  x  x  x',
    'E  E  E  E  E  C^ h  c  b  D  D  D> x',
    'Ev C  C  C  C  C  h  c  b  D  \\  F^ x',
    'G< G  \\  H< H  a^ h  c  bv F  F  F  x',
    'g  G  d  d  d  a  h  c  c  c> x  x  x',
    'g  G  d  #  dv a  h  h  e  x  x  e^ f^',
    'gv G  d  #  a  a  f  hv e  e  e  e  f',
    'G  G  d  d  a  a  f  f  f  f  f  f  f',
  ],
  { revision: 1, curls: true },
);

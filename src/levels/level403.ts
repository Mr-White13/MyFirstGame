import { levelFromMap } from './levelMap';

/** Level 403 — World 5, easy level: portals (second pass: looser depth, score and CI floors), generated from tools/level-plan.json (seed 100300, attempt 9), score 74 (Very hard). */
export default levelFromMap(
  403,
  [
    'j^ k  k  k  k  k  k> l  l  l  l  l  l>',
    'j  k  j  j  m^ n< n  l  s  s  s  s  s',
    'j  j  j  j  m  o^ n  l  s  p  p  p> q^',
    'j  j  t  t  m  o  n  l  s  p  r< r  q',
    'j  j  t  m  m  n  n  l  s  s> @0 q  q',
    'j  j  t  t  t> n  u^ l  l  l  l  l  l',
    'v< v  v  v  v  v  u  w< w  w  w  w  u',
    'x  x  x  x  x  x> u  y^ z  z> y  w  u',
    'E  E  E  @1 A^ B^ u  y  y  y  y  u  u',
    'E  A  E  E  A  B  u  u  u  u  u  u  D',
    'E  A  A  A  A  B  C< C  C  C  D< D  D',
    'Ev F< F  F  G^ B  B  B  B  B  B  D  D',
    'G  G  G  G  G  H  H  H  H> @1 h  h  I^',
    'G  a  a> b^ c^ H  g  g  h  h  h  I  I',
    'G  a  b  b  c  H  H  g  h  d< d  d  d',
    'G  a  b  c  c  e^ g  g  h  i  i  i  i',
    'G  a  b  b  f^ e  gv @0 h  h  h  h> i',
    'G  f  f  f  f  e  e  i< i  i  i  i  i',
  ],
  { revision: 1, curls: true },
);

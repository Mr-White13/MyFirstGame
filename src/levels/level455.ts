import { levelFromMap } from './levelMap';

/** Level 455 — World 5, normal level: twins, portals, generated from tools/level-plan.json (seed 55402, attempt 7), score 70 (Very hard). */
export default levelFromMap(
  455,
  [
    'l< l  q  q  q  m< m  n  n  n  n  n  n>',
    'o^ l  q  m  q  q  m  n  n  n  n  p^ u',
    'o  l  q  m  m  m  m  @0 p  p  p  p  u',
    'o  l  qv u  u  u  u  u  u  r  r  r> u',
    'l  l  u  u  s  s> @1 t^ u  u  u  u  u',
    'l  u< u  t  t  t  t  t  v  v  v> e  w^',
    'l  x  x  t  y< y  y  y  v  z^ A^ e  w',
    'B^ @0 x  t  B  B  z  y  z  z  A  e  w',
    'B  x  x  t  F  B  z  z  z  e  e  e  w',
    'B  x  C  t  F  B  e  e  e  e  a  a  w',
    'B  x  C  C> F  B  e  D  D  D  D> a  E^',
    'B  xv F< F  F  B  e  G  G  G  H^ a  E',
    'B  B  B  B  B  B  e  Gv I< I  H  av E',
    'j  j  b  b  b  b> e  e  e  e  H  @1 E',
    'j  j  c< c  d< d  d  d  d  ev H  g  f^',
    'j  j  h  c  c  c  c  f  i  g< g  g  f',
    'j  j  h  h  h  h> c  f  i  i  i  i> f',
    'jv k< k  k  k  k  c  f  f  f  f  f  f',
  ],
  { revision: 1, lives: 1, curls: true, twins: [['r', 'G'], ['v', 'x'], ['y', 'z']] },
);

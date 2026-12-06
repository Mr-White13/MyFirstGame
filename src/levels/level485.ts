import { levelFromMap } from './levelMap';

/** Level 485 — World 5, normal level: twins, portals, bombs, generated from tools/level-plan.json (seed 58400, attempt 0), score 72 (Very hard). */
export default levelFromMap(
  485,
  [
    'h< h  h  h  h  h  s  i< i  i  i  j< j',
    'k  k  k  k  k> h  s  @0 l  l  l  l> j',
    'k  m  m> h  h  h  s  n  l  n  n  n> j',
    'k  m  s  s  s  s  s  n  n  n  o< o  o',
    'k  m  s  p^ v  q< q  q  q  q  q  r^ o',
    'k  k  s  p  v  v  v  v  v  v  q  r  o',
    's< s  s  p  p  p  p  p  p  v  t^ @1 u^',
    'y  y  y  y  z  p  p  p  p  v  t  t  u',
    'y  D  D  y  z  w  u  u  u  vv t  t  u',
    'y  D  E  y  z  w  w  w> u  u  t  t  u',
    'y  D  E  y  z  B  B  A  A  u  x< x  u',
    'y  D  E  yv z  e  B  A  A  u  u  u  u',
    'D  D  E  @0 zv e  B  Av B  B> g  g  g',
    'D  F  E  b  b  e  B  B  B  C< C  C  g',
    'Dv F  Ev F^ b  e  c  c  @1 G  G> C  g',
    'a  F  F  F  b  e  c  G  G  G  d  d  g',
    'a  a  a  a> bv e  c  c> d  d  d  dv g',
    'e< e  e  e  e  e  f< f  f  f  f  g< g',
  ],
  { revision: 1, lives: 1, curls: true, bombs: ['a', 'r', 'v'], twins: [['k', 'z'], ['m', 'o'], ['n', 'p']] },
);

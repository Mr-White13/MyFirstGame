import { levelFromMap } from './levelMap';

/** Level 481 — World 5, easy level: twins, portals, locks (second pass: looser depth, score and CI floors), generated from tools/level-plan.json (seed 108117, attempt 9), score 74 (Very hard). */
export default levelFromMap(
  481,
  [
    'i^ i  i  i  i  i  i  j  j  j  j  j  j>',
    'i  i  k< k  k  k  i  j  l< l  l  l  l',
    'i  i  q  q  p  k  k  j  j  B  m^ n^ l',
    'i  i  o^ q  p  p> k  k  q^ B  m  n  l',
    'i  i  o  q  q  q  q  q  q  B  m  n  l',
    'i  i  o  s  r< r  r  @0 s^ B  m  n  l',
    't  t> o  s  s  s  s  s  s  B  m  n  u^',
    'o  o  o  v< v  v  v  v  v  B  w^ n  u',
    'E  E  @1 x^ y< y  y  z^ v  B  w  n  u',
    'D  E  E  x  A< A  y  z  B< B  w  u  u',
    'D  D  E  x  y  y  y  z  z  w  w  u  C^',
    'F  D  E  x  x  x  x  x  x  w  @1 u  C',
    'F  Dv E  E  E  E  E> H  x  x  x  u  C',
    'F  F  F  F  F> G  G> H  H  H> x  u  C',
    'd  d  d  @0 g  G  e  a^ b  b  b> u  u',
    'c< c  d  d> g  G  ev a  b  f  f> b  u',
    'c  c  h  g< g  G  G  a  b  b  b  b  u',
    'c  c  h  h  h  h  h> a  a  a  a  a  a',
  ],
  { revision: 1, curls: true, twins: [['b', 'g'], ['d', 'r'], ['n', 'B']], locks: { c: 'h', m: 'D', w: 'a' } },
);

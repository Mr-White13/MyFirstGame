import { levelFromMap } from './levelMap';

/** Level 471 — World 5, easy level: portals, bombs, generated from tools/level-plan.json (seed 57000, attempt 1), score 71 (Very hard). */
export default levelFromMap(
  471,
  [
    'k< k  k  k  k  k  l< l  l  l  m< m  m',
    't  t  t  q  n^ k  o^ s  s  s  @0 p^ m',
    't  q^ t  q  n  k  o  s  r< r  s^ p  m',
    't  q  q  q  n  k  o  s  s  s  s  p  m',
    't  t  t  t> n  k  o  z  z  z  z  p  m',
    'n  n  n  n  n  k  B  B  B  B  z  p  m',
    'u^ v^ w  w> B  B  B  A  x^ B  z  p  m',
    'u  v  w  y^ B  C  C  A  x  x  zv A  A>',
    'u  v  w  y  Bv C  C> A  A  A  A  A  D^',
    'u  v  w  y  F  F  F  E  E  E  E> c  D',
    'u  v  F< F  F  @0 E  E  @1 G< G  c  D',
    'H  H  H  H  H> i  i  i  i  b  G  c  D',
    'i  i  i  i  i  i  J  I  i  b  G  c  I^',
    'i  d  d  J< J  J  J  I  i  b  G  c  I',
    'i  d  f  f  a< a  a  I  i  bv G  cv I',
    'i  dv f  e< e  e  a  I  I  I  I  I  I',
    'i  @1 fv h  h  h  h  h  h  g  g  g> h^',
    'i  i> h  h  j  j  j  j> h  h  h  h  h',
  ],
  { revision: 1, curls: true, bombs: ['e', 'B', 'G'] },
);

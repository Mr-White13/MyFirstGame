import { levelFromMap } from './levelMap';

/** Level 375 — World 4, mixed level: one-life: bombs and armour, full board, long arrows, generated from tools/level-plan.json (seed 38500, attempt 5), score 71 (Very hard). */
export default levelFromMap(
  375,
  [
    'C  C  C  C  C  C  A  w  w  w  v  v> b',
    'C  y  y  y  y  C  A  w  a  w  v  B  b',
    'C  y  C  C  C  C  A  w  a  w  v  B  b',
    'C  y  C  z  z  z  A  w  a  w  x^ B  b',
    'C  yv Cv zv A< A  A  wv a  x  x  Bv b',
    'C  F  F  F  D^ E^ a  a  a  x  b  b  b',
    'F  F  g  Fv D  E  a  i  k  x  b  G< G',
    'F  e  g  j  D  a< a  i  k  b  b  f  G',
    'F  e  g  j  D  i  i  i  k  bv d  f  G',
    'F  e  g  j  D  i  c^ k  k  d< d  f  G',
    'F  ev g  j  i  i  c  k  t  t  t  fv G',
    'F  g< g  j  i  h^ c  k  t  q  q  q  q',
    'r  r  j  j  iv h  c  k  t  q  m  m  q',
    'r  n  jv k< k  k  k  k  t  q  l  m  q',
    'r  n  s  s  s  s  s  s  t  q  l  m  q',
    'r  n  s  t  t  t  t  t  t  l< l  mv q',
    'r  nv s  t  o< o  o  o  p< p  p  p  qv',
    'rv s< s  t  t  t  t  t  t> u  u  u  u>',
  ],
  { revision: 1, lives: 1, bombs: ['b', 'c', 'm'], armored: ['g', 'o'] },
);

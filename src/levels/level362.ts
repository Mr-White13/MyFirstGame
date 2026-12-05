import { levelFromMap } from './levelMap';

/** Level 362 — World 4, locks and keys level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 35100, attempt 11), score 77 (Very hard). */
export default levelFromMap(
  362,
  [
    'u  u  t  t  t  t> u  u  u  u  u  u> v  v  v  v>',
    'w^ u  u  u  u  u  u  z  z  z  z  x< x  x  x  x',
    'w  w  w  w  y< y  z< z  A< A  z  z  z  B^ C^ D^',
    'M  E  E  w  E^ y  y  y  y  y  F< F  z  B  C  D',
    'M  G^ E  E  E  B  B  B  B  y  y  y  y  B  C  D',
    'M  G  G  G  G  G  G  O  B  B  B  B  B  B  C  D',
    'M  S  S  S  S  S  G  O  J  H  H  H  H  H> C  D',
    'M  S  I  I  I> S  G  O  Jv H  K  K  K  K> C  C',
    'M  S  I  L< L  S  G  O  O  H  H  H  H  H  H  C',
    'Mv S  I  I  L  S  G  N^ O  O  O> c  c  c  H  C',
    'S  S  L  L  L  G  G  N  N  N  N  N  N  c  C  C',
    'S  P< P  P  P  G  Q< Q  Q  Q  Q  Q  N  c  C  R^',
    'S  d  e  e  P  G  a  a  a  a  a  b  N  c  C  R',
    'Sv d  e  p  p  G  av b< b  b  b  b  N  c  c> R',
    'd< d  e  e> p  G  f  f  f  f  f  f  N  m  m  R',
    'p  p  p  p  p  G  f  s  s  s  s  fv N  N  m  g^',
    'p  s  s  s  s  s  s  s  l  l  s  s  s  N  m  g',
    'p  h  h  h  h  h> q  q  l  i^ o  o  s  N  m  g',
    'p  h  j^ k  n  n  q  q  l  i  i  o  s  N  m  g',
    'p  h  j  k  k> n  q  q  lv i  i  o  s  N  mv g',
    'p  h  j  j  n< n  q  q  r  r  r  ov s  N  N  g',
    'pv q  q  q  q  q  q  q  q  q> r  r> s  s> N  g',
  ],
  { revision: 1, curls: true, locks: { M: 'h', P: 'q', Q: 'b', S: 'f' } },
);

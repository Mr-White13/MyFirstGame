import { levelFromMap } from './levelMap';

/** Level 417 — World 5, easy level: twins (second pass: looser depth, score and CI floors), generated from tools/level-plan.json (seed 101700, attempt 2), score 74 (Very hard). */
export default levelFromMap(
  417,
  [
    'p  p  p  p  l  l  l> q  q  q  m  m> n^',
    'p  o< o  pv l  s  s  s  s  qv n  n  n',
    'r  r  r  r  l  u  u  u  s  y  z  z  z',
    'v  t  t  r  l  u  l  u  s  y  z  B  B',
    'v  t  r< r  l  l  l  u  sv y  z  A  B',
    'v  tv w  w  w  u< u  u  E  y  z  A  B',
    'vv w< w  x< x  x  d  d  E  yv z  A  B',
    'C  C  C  C  C  x  d  E  E  z< z  Av B',
    'C  D  D  D  D  x  d  E  a  a  B< B  B',
    'C  C  C  C> D  d  d  E  a  H  H  H  J',
    'D< D  D  D  D  d  F  Ev a  H  k  k  J',
    'd  d  d  d  d  d  F  a  a  H  H  k  J',
    'd  F< F  F  F  F  F  a  G  G> Hv k  J',
    'd  e  i  i  i  i  I^ a  G  b  g  k  Jv',
    'd  e  i  K  K> i  I  av G  bv g  k  k',
    'd  e  K  K  c^ i  I  f  G  G  g  h  k',
    'dv ev c  c  c  i  I  f  f  f> gv hv k',
    'i< i  i  i  i  i  j< j  j  j  j  k< k',
  ],
  { revision: 1, twins: [['e', 'y'], ['n', 'x'], ['z', 'G']] },
);

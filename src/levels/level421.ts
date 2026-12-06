import { levelFromMap } from './levelMap';

/** Level 421 — World 5, easy level: twins, portals, generated from tools/level-plan.json (seed 52004, attempt 12), score 74 (Very hard). */
export default levelFromMap(
  421,
  [
    'm  m  m  m  m  h< h  h  h  h  h  i< i',
    'm  j< j  j  @0 k  k  k  k  k> h  h  h',
    'm  e  q  j  r  k  p  p  p  p  p  p  h',
    'm  e  q  j  r  k  l  l  l  l  l> p  h',
    'mv e  q  j  r  k  n^ o< o  o  o  pv h',
    'e  e  qv j  rv k  n  t  s  s  s  s> h',
    'e  j  j  j  n  n  n  t  s  t^ v  @1 h',
    'e  e  u< u  n  z  z  t  t  t  v  A  v^',
    'B  e  y  u  n  w^ z  z  z  x^ v  A  v',
    'B  e  yv u  n  w  C  C  zv x  v  A  v',
    'B  e  u  u  n  w  w  C  x  x  v  Av v',
    'Bv e  n  n  n  D  D  C  C  C> v  v  v',
    'e  e  n  D< D  D  F  F  F  F  E  E  E>',
    'e  F  F  F  F  F  F  b  b  Fv E  d  d',
    'e  F  @0 G< G  a  a> b  b  @1 E  d  E',
    'e  F  a  a  a  a  b  b  b  b> E  d  E',
    'e  F  a  c< c  c  c  f  f  f  E  dv E',
    'ev F  a  f< f  f  f  f  g< g  E  E  E',
  ],
  { revision: 1, curls: true, twins: [['j', 'D'], ['r', 'u'], ['z', 'C']] },
);

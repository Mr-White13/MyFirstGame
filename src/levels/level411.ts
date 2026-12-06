import { levelFromMap } from './levelMap';

/** Level 411 — World 5, easy level: portals, armor, generated from tools/level-plan.json (seed 51001, attempt 0), score 71 (Very hard). */
export default levelFromMap(
  411,
  [
    'm  j  j  j  j  g< g  g  g  g  g  g  g',
    'm  j  h< h  j  j  j  j  j  p  p  p  p',
    'm  j  j  h  h  h  h  h  j  i< i  i  p',
    'm  m  m  m  m  j< j  j  j  @0 k^ i  p',
    'l  l  l  l> mv k  k  k  k  k  k  i  p',
    'l  n< n  q  q  q  q  q  q  o^ i  i  pv',
    'l  l  n  q  r  r  r  o  o  o  x  x  x',
    's  n  n  qv r  @1 r  r> t  t  w  w  x',
    's  s  s  s> r  D  D  B  B  t  w  w  x',
    'v  v  v  v  v  D  A  B  t< t  w  w  x',
    'u  u  u  u> vv D  A  B  w  w  w  w  x',
    'y  y  y  y  D  D  A  B  w  w> f  f  xv',
    'yv z< z  y  D  A< A  B  B  B  B> f  f',
    'a  a  z  y  D  e  C^ F  F  F  F  F  f',
    'a  y  y  y  D  e  C  F  E  E  E  F  f',
    'a  D< D  D  D  e  C  F  Ev c  E  Fv f',
    'av b  b> d  @1 e  C  c< c  c  @0 C  f',
    'd< d  d  d  e< e  C  C  C  C  C  C  fv',
  ],
  { revision: 1, curls: true, armored: ['A', 'B'] },
);

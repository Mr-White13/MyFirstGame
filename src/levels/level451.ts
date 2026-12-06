import { levelFromMap } from './levelMap';

/** Level 451 — World 5, easy level: twins, bombs, generated from tools/level-plan.json (seed 55000, attempt 6), score 75 (Very hard). */
export default levelFromMap(
  451,
  [
    'm^ n^ r  r  o< o  o  o  p  p  p  p> z',
    'm  n  r  s  s  s  s  o  p  t  q< q  z',
    'm  n  r  s  t  t  t  o  p  t  u  q  z',
    'm  n  rv sv tv n  t  t  t  t  uv q  z',
    'm  n  n  n  n  n  v^ w< w  q  q  q  z',
    'm  m  x< x  x  x  v  y^ w  w  w  z< z',
    'A^ B^ C< C  C  x  v  y  D< D  D  D  D',
    'A  B  B  B  C  x  v  y  E< E  E  E  E',
    'A  x  x  C  C  x  v  y  y  F  F  F  F>',
    'A  G^ x  x  x  x  I  I  y  F  H  H  H',
    'A  G  G  G  G  G  f  I  y  F  K  K  Hv',
    'A  A  b  b  b  b  f  Iv y  J^ Kv J  c',
    'L^ a^ bv e  e  b  f  f  c^ J  J  J  c',
    'L  a  d< d  ev b  b  f  c  c  c  c  c',
    'L  a  f  f  f  f  f  f  h  h  h  h  l',
    'L  a  fv g  g> i  a  j  hv k  k  k  l',
    'L  a  i< i  i  i  a  j  j  j  j> kv l',
    'L  a  a  a  a  a  a  l< l  l  l  l  l',
  ],
  { revision: 1, bombs: ['e', 'j', 'w'], twins: [['b', 't'], ['p', 'F'], ['r', 's']] },
);

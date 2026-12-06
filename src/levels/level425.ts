import { levelFromMap } from './levelMap';

/** Level 425 — World 5, normal level: twins, armor, generated from tools/level-plan.json (seed 52404, attempt 2), score 70 (Very hard). */
export default levelFromMap(
  425,
  [
    'B  B> D  D  C  C  C> D  D  D  D  D  D>',
    'B  c  E^ D  D  D  D  D  G  G  G  G  G',
    'B  c  E  E  E  E  E  F^ G  b  b  b  d',
    'B  c  c  G^ F  F  F  F  G  b  I^ b  d',
    'B  H^ c  G  G  G  G  G  G  b  I  I  d',
    'B  H  c  a< a  a  a  a  a  b  b  b> d',
    'c^ H  c  v  v  v  v  d^ a  a  a  a  d',
    'c  c  c  v  e  f  v  d  d  d  d  d  d',
    'i  i  e< e  e  fv v  n  n  n  l  l  p^',
    'i  g< g  g  g  g  v  n  h^ n  h  l  p',
    'iv j^ k< k  q  g  v  n  h  n  h  lv p',
    'u  j  m^ k  q  v  v  nv h  h  h  o  p',
    'u  j  m  k  q  v  o< o  o  o  o  o  p',
    'u  j  m  q< q  v  v  v  s  s  s  t  t',
    'u  j  m  r  r  r  r> v  sv t^ s  t  A',
    'uv j  j  j  j  j  v< v  x  t  t  t  A',
    'w  w  w  w  w> y  y  y  x  x  x  x> A',
    'y< y  y  y  y  y  z< z  z  z  z  A< A',
  ],
  { revision: 1, lives: 1, armored: ['a', 'C'], twins: [['d', 'q'], ['k', 'G'], ['m', 'F']] },
);

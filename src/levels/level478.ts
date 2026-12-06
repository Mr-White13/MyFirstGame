import { levelFromMap } from './levelMap';

/** Level 478 — World 5, normal level: twins, bombs, armor, generated from tools/level-plan.json (seed 57701, attempt 19), score 76 (Very hard). */
export default levelFromMap(
  478,
  [
    'g  t< t  t  t  t  t  u  u> S  w  w  O  O  O  O',
    'g  C  C  C  C  C  t  u  v^ S  w  w  w  w  w> O',
    'g  C  x^ y  y> z^ t  u  v  S  w  A  A> B^ O  O',
    'g  C  x  x  z  z  t  u  u  S  w  A  B  B  O  F',
    'g  Cv I  z  z  D^ t  E  E> S  w  A  A  A  O  Fv',
    'g  g  I  z  D  D  t  E  S  S  w  w  w  A  O  O',
    'H  g  I  z  D  G^ E  E  S  J  J  J  J  J  J  O',
    'Hv g  Iv z  D  G  G  G  S  Jv K  K  K  K> J  O',
    'g  g  N  z  D  D  z  G  S  M  K  L< L  L  L  O',
    'g  N  N  z  z  z  z  G  S  M  M  M> Q  Q  c  O',
    'g  Nv G  G  G  G  G  G  S  S  S  P  P  Q  c  Ov',
    'g  g  G  R  R  R  R  R  R  R  S  Pv P  Qv c  c',
    'f  g  G  Rv S< S  S  S  S  S  S  a< a  a  b  c',
    'f  g  G  G  G  l  l  l  l  l  b< b  b  b  b  c',
    'f  g  h  h  G  l  e  e  e  l  l  l  l  l  l  c',
    'f  g  d  h  G  l  e  n  i  i  i  i  i  i  c< c',
    'f  g  dv h  G  l  ev n  i  k  k  k  k  i  s  s',
    'fv gv h< h  G  l  n  n  k  k  s  s  s  iv s  s',
    'l  l  l  l  l  l  n  j^ kv j  s  p  p  p  s  s',
    'lv m< m  m  m  n  n  j  j  j  s  s  s  p  s  s',
    'n< n  n  n  n  n  q  o  o  o  o> r  s  pv s  s',
    'q< q  q  q  q  q  q  r< r  r  r  r  s  s  s  sv',
  ],
  { revision: 1, curls: true, bombs: ['x', 'O', 'R'], armored: ['g', 'H', 'I'], twins: [['a', 'p'], ['e', 'S'], ['i', 'Q'], ['r', 'E']] },
);

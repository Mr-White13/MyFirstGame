import { levelFromMap } from './levelMap';

/** Level 433 — World 5, hard level: twins, core, bombs, generated from tools/level-plan.json (seed 53203, attempt 1), score 78 (Very hard). */
export default levelFromMap(
  433,
  [
    'A< A  A  A  B< B  B  B  B  B  C  C  C  C  C> D^',
    'E^ F^ G^ F  F  F  F  F  F  B  C  H^ I< I  H  D',
    'E  F  G  F  K  K  K  J  F  B  C  H  H  H  H  D',
    'E  F  F  F  K  J< J  J  F  B  C  L  L  L  L  D',
    'E  E  E  E  K  K  K  K> F  B  C  Lv W  W  W  D',
    'P  P  M^ E  B  B  B  B  B  B  C  S  W  D  D  D',
    'P  M  M  V  V  V  V  V  N< N  N  S  W  D  O< O',
    'Pv M  V  V  X  X  Q^ V  R  R> N  S  W  D  D  O',
    'T  U  U  U  X  Q  Q  V  N  N  N  Sv W  W  O  O',
    'T  T  T> Uv X  Q  Y  Vv e  e  e  Z  b  W  W  W',
    'j  j  j  j  X  Q  Y  e  e  Z  Z  Z  b  c  c  Wv',
    'j  X< X  X  X  Y< Y  e  Z< Z  a  a> b  b> cv g',
    'j  d< d  i  i  i  i  ev f< f  f  f  g< g  g  g',
    'j  k  d  i  h< h  i  i  i> r  m  m  m  m  m  o',
    'jv kv d  i  p  p  v  q  q  r  m  l< l  l  m  o',
    't  t  d  d  p  p  v  n  q  r  mv o  o  o  o  o',
    'y  t  s  d  p  p  v  nv q  r  o< o  z  z  z  z',
    'y  t  s  d  p  pv v  q< q  r  r  r> z  w  w  z',
    'y  t  sv d  p  u  v  v  v  v  v  v  z  z  w  z',
    'y  t  d  d  p  u  u  u  u  u  u  v  v  v  w  z',
    'y  t  t  t> y  y  y  y  y  y  u  u  u> vv wv z',
    'y  y  y  y  y  x< x  x  x  y  y  y  y  y  y> zv',
  ],
  { revision: 1, tier: 'hard', curls: true, core: 'L', bombs: ['i', 'm', 'K'], twins: [['b', 'X'], ['g', 'A'], ['F', 'S'], ['M', 'T']] },
);

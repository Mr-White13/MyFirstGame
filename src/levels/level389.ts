import { levelFromMap } from './levelMap';

/** Level 389 — World 4, mixed level: mirrors, locks and armour, full board, long arrows, generated from tools/level-plan.json (seed 39702, attempt 23), score 75 (Very hard). */
export default levelFromMap(
  389,
  [
    'o< o  o  o  o  o  p< p  p  p  p  p  q  q  q> r^',
    's^ t< t  z  z  o  w^ w  w  w  w  p  q  r  r  r',
    's  K  t  u  z  v^ w  w  w  w  x  x> q  q  q  q',
    's  K  t  uv z  v  C  v  y^ x  x  A  A  A  A  B',
    's  K  t  t  zv v  C  v  y  x  A< A  B< B  B  B',
    's  K  K  K  K  v  C  v  y  x  x  D  D  D  D  D',
    's  s  s  J  K  v  Cv v  y  \\  D< D  E^ F< F  D',
    'G  G> H  J  K  v  v  v  y  E  E  E  E  I^ F  D',
    'H  H  H  J  K  \\  y  y  y  E  F  F  F  I  F  D',
    'H  J< J  J  K  K> y  /  L  L  L  \\  F  F  F  L^',
    'H  M  N< N  N  N  y  O  O  O> L  L  L  L  L  L',
    'H  M  T  T  T  P^ y  W  W  W  W  Q^ X  X  X  R^',
    'H  M  T  P  P  P  y  U  U  U  W  Q  X  S< S  R',
    'H  Mv Tv y  y  y  y  U  V  V  W  Q  X  #  R  R',
    'H  y  y  y  h  h  /  Uv Vv V  Wv Q  Xv R  R  a^',
    'Hv l  l  k  h  f  f  f  f  f  f  Q  Q  R  a  a',
    'l  l  j  k  h  h  d  d  d  d  f  b^ R  R  a  c^',
    'l  j  j  k  /  h  h  h  h  dv f  b  R  #  a  c',
    'l  j  g  k  e< e  e  e  h  f< f  b  b  #  a  c',
    'l  j  gv k  m  m  n  h< h  i  i  i  i  i  i> c',
    'l  jv k< k  m  \\  n  n  n  n  c  c  c  c  c  c',
    'l  l  l  l> m  m  m  m  m> n  n  n  n  n  n  n>',
  ],
  { revision: 1, curls: true, armored: ['q', 'w'], locks: { e: 'c', f: 'R' } },
);

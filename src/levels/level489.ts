import { levelFromMap } from './levelMap';

/** Level 489 — World 5, normal level: twins, portals, core, generated from tools/level-plan.json (seed 58800, attempt 2), score 78 (Very hard). */
export default levelFromMap(
  489,
  [
    'y^ y  y  y  y  y  y  z< z  z  A  A  A  A  A  A>',
    'y  y  B< B  B  B  C< C  C  z  A  D  D> z  z  z',
    'y  y  H  H  H  B  E^ @0 C  z  z  z  z  z  J  z',
    'y  y  H  L  H  E  E  F^ C  J  J  J  J  J  J  z',
    'y  y  H  L  H  F  F  F  C  J  G  G  G  G  G> z',
    'y  y  H  L  H  H  H  H> C  J  G  I^ J  J  J> K^',
    'N  N  H  Lv C  C  C  C  C  J  G  I  J  K  K  K',
    'M^ N  N  N> O  O  O  O> U  J  G  G  J  K  X  W',
    'M  P< P  P  O  Q< Q  Q  U  J  J  J  J  K  X  W',
    'M  @1 R^ P  S^ T^ V  Q  U  U> @2 K  K  K  X  W',
    'M  R  R  P  S  T  V  V  V  V  V> K  W^ @0 Xv W',
    'R  R  P  P  S  T  a< a  b  b> c  c> W  W  W  W',
    'd  d  d  d> S  T  e^ a  b  f^ c  c  c  c  c  g^',
    'd  i  i  i  S  T  e  e  b  f  f  f  f  f  f  g',
    'd  i  h< h  S  S  S  e  b  b  b  b  b  b  f  g',
    'd  i  i  i> j^ d  k^ g  g  g  g  m  m  m  f  g',
    'd  j  j  j  j  d  k  k  l  l> g  g  @1 m  m> g',
    'd  d  d  d  d  d  t  k  l  n  n> g  g  g  g  g',
    'o^ p< p  p  p  p  t  k  l  n  u  q  q  q  q  q>',
    'o  r< r  r  r  p  t  t  l  n  u  v  v  v  n  n',
    'o  s  s  s  s> p  x  tv @2 n  u  u  u> vv n  w^',
    'o  o  o  o  o  p  x  x  x> n  n  n  n  n  n  w',
  ],
  { revision: 1, curls: true, core: 'R', twins: [['r', 'x'], ['E', 'T'], ['F', 'S'], ['H', 'M']] },
);

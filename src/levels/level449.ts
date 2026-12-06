import { levelFromMap } from './levelMap';

/** Level 449 — World 5, normal level: portals, bombs, armor, generated from tools/level-plan.json (seed 54804, attempt 13), score 77 (Very hard). */
export default levelFromMap(
  449,
  [
    'x< x  x  y< y  y  y  B  z  z  z  z  z  z> I  I',
    'A^ E  x  L  L  L  y  B  B  B> @0 C< C  C  C  I',
    'A  E  x  L  D^ L  F  F  F  G  G  G  G  G  C  I',
    'A  Ev x  L  D  L  L  L  Fv Gv C  C  C  C  C  I',
    'A  L  L  L  D  D  S  S  S  H  H  H  H  H  H> Iv',
    'A  L  b  b  J^ D  K  K^ S  H  W  W  W  W  W  W',
    'L< L  b  @1 J  J  K  K  S  W  W  M< M  M  N^ W',
    'O  O> b  b  b  J  R  R  S  S  P  P  P  P> N  W',
    'O  Q< Q  a  b  J  R  R  R> S  S  S> @2 T^ N  W',
    'O  O  Q  a  b  J  U< U  U  l  l  T  T  T  N  W',
    'V^ Q  Q  a  b  J  J  J  U  U  l  @1 W< W  W  W',
    'V  Q  a< a  b  b  b  b  b  b> l  l  l  l  l  l',
    'V  V  V  V  m  m  m  m  c  c> j  j  j  j  d^ l',
    'e  e> g  V  m  i  i  i  c  .  d  d  d  j  d  l',
    'e  f  g  V  m  h  h  i  c  c  c  c  d  j  d  l',
    'e  fv g  g> m  hv @2 i  i  i  i  i> d  jv d  l',
    'e  e  u  n  m  m  m  m  m  k  k  k> d  d  d  lv',
    'u  u  u  n  n  n  s  s  m  m  m> q  q  q  q  q',
    'u  r  r  r  r  nv o^ s  q  q  q  q  v  p  p> qv',
    'u  r  r  r  r  o  o  s  q  v  v  v  v  p  w  w',
    'u  rv s< s  s  s  s  s  q  v  t< t  @0 p  p  w',
    'u  u  u  u  u  u> q  q  q  v  v  v  v  v> p  wv',
  ],
  { revision: 1, curls: true, bombs: ['C', 'M', 'V'], armored: ['x', 'A', 'R'] },
);

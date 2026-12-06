import { levelFromMap } from './levelMap';

/** Level 497 — World 5, normal level: twins, portals, bombs, armor, generated from tools/level-plan.json (seed 59601, attempt 9), score 76 (Very hard). */
export default levelFromMap(
  497,
  [
    'v^ w< w  x< x  x  x  y< y  y  y  y  B  C  C  C',
    'v  @0 w  z  z  z^ E  A< A  A  A  A  B  B  B> C',
    'w  w  w  z  z  z  E  C^ H  @1 C  C  C  C  C  C',
    'D  D  D  D  z  z  E  C  H  F  C  I  I  I  I  I',
    'Dv P  Q  D  D  E< E  C  H  Fv C  I  N  N  N  N',
    'P  P  Q  G  D  D  G^ C  H  H> C  I  I  I> M  N',
    'P  O  Q  G  G  G  G  C  C  C  C  n  J< J  M  N',
    'P  O  Q  Q  Q  K< K  K  K  K  f  n  n  J  M  N',
    'P  O  L< L  Q  Q  g  f  f  f  f  b  n  J  Mv Nv',
    'P  O  O  O> @2 Q  g  f  d  d  h  b  n  J  J  J',
    'P  P  P  P  P> Qv g  f  f  d  h  b  n  T  T  T',
    'c  R  a  a  a  a  g  S  f  d  h  b  n  T  T  T',
    'c  R  a  R^ U  a  g  Sv f  d  h  b  n  n  n  Tv',
    'c  R  R  R  Uv av g  g  f  d  h  bv j  @2 n  n',
    'c  c  c  c  c  c  c> g  f  dv h  h  j  e  e> n',
    'p  p  p  p  p  p  @1 g  f  f  f> h  j  e  m  n',
    'p  p  p  p  p  p  o  gv h< h  h  h  j  e  m  n',
    'p  p  l  l  l  l  o  o  i< i  i  i  jv e  m  n',
    'p  p  l  k^ @0 lv q  o  t  t  t  i  m< m  m  nv',
    'p  p  l  k  s  s  q  o  o  o> t  t  u  u  u  u',
    'pv p  p  k  k  s  q  q  q  q  q> t  u  r  r> u',
    's< s  s  s  s  s  t< t  t  t  t  t  uv r  u  u',
  ],
  { revision: 1, curls: true, bombs: ['x', 'Q', 'R'], armored: ['b', 'p', 'S'], twins: [['w', 'K'], ['y', 'E'], ['z', 'G'], ['D', 'O']] },
);

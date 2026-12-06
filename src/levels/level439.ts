import { levelFromMap } from './levelMap';

/** Level 439 — World 5, hard level: twins, portals, bombs, armor, generated from tools/level-plan.json (seed 53810, attempt 7), score 77 (Very hard). */
export default levelFromMap(
  439,
  [
    'w  w  w  w  w  w> G  G  G  G  C  C  C  C  C  C',
    'x^ G  G  G  G  G  G  A  A  G  C  y< y  y  y  C',
    'x  G  z^ A< A  A  A  A  B^ G  C  C  C  C  y  C',
    'x  G  z  B  B  B  B  B  B  G  G  G  G  Cv D^ C',
    'x  G  z  B  E^ H  H  F^ I  I  I  I  I  @0 D  D',
    'G< G  z  B  E  E  Hv F  Iv @1 J< J  I  K  K> D',
    'L  L  z  N  N  E  E  F  F  F  F  J  I  K  D  D',
    'L  z  z  P  N  V  V  V  V  R  F  J  I  K  D  S',
    'Lv M^ N^ P  N  O  Q  O^ V  R  F  J  I  K  D  S',
    'g  M  N  Pv N  O  Q  O  V  R  J  J  I  K  D  S',
    'g  M  N  N  N  O  Qv O  V  R  R  R> K  K  D  Sv',
    'g  M  M  M  M  O  O  O  V  V  V  V  K  @2 D  D',
    'g  T  T  T> M  M  M  M  M  M  U^ V  V  V> f  f',
    'g  g  a^ c  c  c  c  c  c  M  U  U  U  U  U  f',
    'i  g  a  c  b< b  b  b  cv M  d  d  d  d> e  f',
    'i  g  a  a  a  a  a  b  h  M  e< e  e  e  e  fv',
    'i  gv j  j  j  b  b  b  h  h  h  h  h  h> v  v',
    'i  i  i> m  jv @0 p  p  p  p  p  k^ l  l  l  v',
    'm  m  m  m  o  o  o  o  o  o  p  k  lv k  l  v',
    'mv n  n  n  o  r  p  p  p  p  p  k  k  k  l  v',
    'n< n  q  @2 ov r  pv s  @1 t  t  t  t  t  l  v',
    'q< q  q  r< r  r  s< s  t< t  u< u  u  t  v< v',
  ],
  { revision: 1, tier: 'hard', bombs: ['I', 'L', 'O'], armored: ['f', 'g', 'p'], twins: [['c', 'V'], ['l', 'E'], ['B', 'M'], ['N', 'U']] },
);

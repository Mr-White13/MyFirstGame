import { levelFromMap } from './levelMap';

/** Level 414 — World 5, normal level: portals, mirrors, generated from tools/level-plan.json (seed 51309, attempt 6), score 74 (Very hard). */
export default levelFromMap(
  414,
  [
    'v< v  v  G  G  G  G  G  G  w< w  w  w  w  w  w',
    'x^ D  v  G  y  y> /  z< z  A^ B  B  B  B> C^ w',
    'x  D  v  G  y  I  I  I  z  A  @0 C  C  C  C  w',
    'x  Dv v  G  y  I  J  J  z  A  E  C  w  w  w  w',
    'x  @1 v  G  y  I  J  z  z  A  E  E  E  E  E> F^',
    'x  G< G  G  y  I  J  J  H^ #  #  #  H  H  H  F',
    'x  x  y  y  y  Iv M  Jv H  H  H  H  H  K^ H  F',
    'U  U  y  L  L  L> M  M  M  M> e  e  \\  K  H  F',
    'N^ U  O^ L  @0 P  P  P  P  P  e  R  R  K  H  F',
    'N  U  O  L  O  O  O  O  @2 Pv e  R  S  K  #  F',
    'N  U  O  L  O  e  e  e  e  e  e  R  S  K  K  F',
    'N  U  O  O  O  e  Q< Q  Q  Q  Q  Rv S  S  S> F',
    'U  U  /  T< T  e  e  e  e  e  c  c  c  c  c  c',
    'Uv a< a  b  T  c  c  c  c  e  c  h  h  h  h  c',
    'i  i  a  bv \\  cv d< d  c  ev c  f< f  f  h  c',
    'i  i  a  a  a  a  a  a  c  c  c  \\  g  g> hv c',
    'iv i  i  i  i  i  i  j< j  j  j  j  k  k  k  k',
    'p  p  p  p  t  i  i  m  m  m  \\  j  k  r  r  kv',
    'p  l  l  p  t  i  i  i  q  m  j  j  k  r  o  u',
    'p  s  lv p  t  i  i  i  q  mv j  n^ k  r  ov u',
    'p  s  @2 pv t  i  @1 q< q  \\  j  n  k  r  r> u',
    's< s  t< t  t  i  n  n  n  n  n  n  k  k  k  uv',
  ],
  { revision: 1, curls: true },
);

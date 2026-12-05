import { levelFromMap } from './levelMap';

/** Level 392 — World 4, walls and mirrors level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 33813, attempt 10), score 74 (Very hard). */
export default levelFromMap(
  392,
  [
    'w^ E  E  E  x  x  x  x  x  x> y  y  y  y  y> z^',
    'w  E  A^ E  x  C  C  y  y  y  y  F  F  F  F  z',
    'w  E  A  E  x  x  C  y  D  D  D  z  z  z  F  z',
    'w  A  A  E  B^ C< C  y  y  y  Dv z  /  z  F  z',
    'w  E< E  E  B  B  B  G  \\  y  y  z  z  F< F  z',
    'w  w  w  w  w  w  B  G  G  G  G  G> z  z  z  z',
    'M  M  M  M  M  w  B  S  \\  H< H  #  S  S  S  S',
    'M  I^ J  J> M  w  \\  S  S  S  S  S  S  K< K  S',
    'M  I  I  I  I  w  w  w  w  w  /  R  R  L^ K  S',
    'Mv N< N  N  N  P  Q  Q  Q  w  V  V  R  L  K  S',
    'c  c  c  O  O> P  P  P> Qv w  w  V  R  R> K  Sv',
    'c  d  c  #  #  T  T  T  T  T  w  V  n  n  n  n',
    'c  d  c  a  a  T  e  e  /  Tv w  V  j  j  U^ n',
    'c  d  c  a  g  g  s  e  b  b  w  Vv j  f  U  n',
    'c  d  c  a  a> g  s  e  e  b  b  b> j  f  U  n',
    'cv dv c  c  c  g  s  s  e  e> l  l  j  fv U  n',
    't  t  g< g  g  g  q  s  h^ i  i^ l  j  j> U  n',
    't  p  p  p  p  /  q  s  h  i  i  l  U  U  U  n',
    't  p  k< k  p  r  q  s  h  U  U  lv U  m  m> nv',
    't  o  o> k  pv r  qv s  h  \\  U  U  U  m  u  u',
    't  o  #  k  \\  r  r> sv h  u  u  u  u  m  m  u',
    'tv u< u  u  u  u  u  u  u  u  v  v> u  u  u  u',
  ],
  { revision: 1, curls: true },
);

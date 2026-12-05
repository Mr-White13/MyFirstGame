import { levelFromMap } from './levelMap';

/** Level 395 — World 4, mixed level: one-life: mirrors and armour, full board, long arrows, generated from tools/level-plan.json (seed 39500, attempt 25), score 73 (Very hard). */
export default levelFromMap(
  395,
  [
    't  t  t  t> x  x  x  x  x  x  u  u  u  u  u  u>',
    't  x  x  x  x  v^ \\  w  w> x  x  x  x  x  x> y^',
    't  t  t  z  z> v  A^ w  B  B  B> G  G  w  w  y',
    'E  E  \\  z  v  v  A  w  B  C< C  G  F  w  D^ y',
    'H  E  E  E  E  E> A  w  B  B  B  G  Fv w  D  y',
    'H  A  A  A  A  A  A  w  w  w  w  G  G> w  D  y',
    'H  H  H> J  J  J  J  J  J  I^ w  w  w  w  \\  y',
    'N  N  N  N  N  N  L  L  Jv I  I  I  I  I  I  K^',
    'N  a  a  a  a  N  /  L  L  L> S  S  S  S  I  K',
    'N  a  M  M  M> N  N  N  N  N> R  R  R  S  I  K',
    'N  a  M  O< O  O  O  P^ Q  Q> R  R  R> Sv I  K',
    'N  av p  p  p  p  p  P  Q  I  I  I  I  I  I  K',
    'N  N  p  f  f  f  b^ P  Q  I  d  d  d  K  K  K',
    'c^ N  p  f  b  b  b  P  Q  I  dv h  d  K  e  e',
    'c  N  p  f  b  m  m  m  Q  Q  Q  h  h  K  \\  ev',
    'N  N  p  f  #  #  #  m  m  m  m  m  h  K  o  o',
    'p  p  p  fv g  g> s  s  s  s  s  m  hv K  o  o',
    'p  g  g  g  g  j  s  s  l  l  s  m  n  K  o  o',
    'p  g  i< i  k  j  #  l  l  /  s  m  n  K  o  o',
    'p  g  j^ k< k  j  #  l  r  r  s  m  n  o  o  o',
    'p  g  j  j  j  j  #  l  l> r  s  mv n  n  n> ov',
    'pv g  g  g  q< q  q  q  r< r  s  s  s  s  s  s>',
  ],
  { revision: 1, lives: 1, curls: true, armored: ['s', 'x', 'D'] },
);

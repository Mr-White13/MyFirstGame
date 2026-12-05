import { levelFromMap } from './levelMap';

/** Level 374 — World 4, walls and mirrors level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 33400, attempt 9), score 76 (Very hard). */
export default levelFromMap(
  374,
  [
    'x< x  x  x  x  x  x  y< y  y  z^ A< A  A  A  A',
    'B  B> C  C  C  C> /  F  F  y  z  G  G  D  D> A',
    'B  E^ C  V  /  F< F  F  y  y  z  #  G  G> H^ A',
    'B  E  C  V  I  I> J  J  J  J  z  z  z  z  H  A',
    'B  E  C  V  I  Q  Jv K< K  L< L  L  L  z  z  M^',
    'E  E  C  V  I  Q  Q  .  K  N^ N  N  O  O> P^ M',
    'E  C  C  V  S  S  Qv K  K  N  N  N  O  R^ P  M',
    'E  C  V  V  Sv S  b  b  b  b  b  N  O  R  P  M',
    'E  C  V  h  h  h  h  h  #  T^ b  N  O  R  P  U^',
    'C  C  V  h  W  /  a  h  #  T  b  N  O  R  R  U',
    'C  V  V  h  W  W  a  h  #  T  b  N  O  O  O  U',
    'C  Vv h  h  \\  Wv a  h  e  T  b  N  N  f  /  U',
    'C  q  h  a< a  a  a  h  e  e  bv f  f  f  c^ d^',
    'C  q  q  q  q  q  q  h  h  e  e> fv c  c  c  d',
    'C  g  g  g  g  g> q  i  h  l  l  l  l  l  l  d',
    'C  q  q  q  q  q  q  i  h  l  j  m  m  m  l  d',
    'q  q  v  #  #  s  s  i  hv l  j  m  /  l  l  d',
    'q  v  v  k  k  s  i< i  w  l  jv m  d  d  d  d',
    'q  v  \\  p  kv s  s  s  w  lv /  mv d  n^ u  n',
    'q  v  o^ p  p  p  p> s  w  w  w  d  d  n  u  n',
    'qv v  o  r< r  r  /  sv o  o  w  t  t^ n  uv n',
    'v< v  o  o  o  o  o  o  o  w< w  t  t  n  n  n',
  ],
  { revision: 1, curls: true },
);

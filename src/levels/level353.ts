import { levelFromMap } from './levelMap';

/** Level 353 — World 4, mixed level: hard: mirrors and locks, full board, long arrows, generated from tools/level-plan.json (seed 38404, attempt 8), score 78 (Very hard). */
export default levelFromMap(
  353,
  [
    'w< w  w  w  w  w  x^ y< y  y  z  z  z  z  z> J',
    'A^ D  G  G  G  w  x  B< B  y  z  z  C< C  C  J',
    'A  D  G  D^ G  w  x  x  B  E^ T  T  T  T  C  J',
    'A  D  D  D  G  w  M  B  B  E  T  \\  F< F  F  J',
    'A  A  A  G< G  w  M  H^ E  E  T  I  I  I> F  J',
    'w  w  w  w  w  w  M  H  E  #  T  I  F  F  F  Jv',
    'w  K^ L< L  O  O  Mv H  E  #  T  I  I  T  T  T',
    'w  K  K  L  O  O  O  H  E  #  T  T  T  T  N^ T',
    'w  K  K  L  Ov P^ O  Q^ E  f  f  f  f  N  N  T',
    'w  K  K  L  g  P  O  Q  /  f  /  R^ f  N  k  T',
    'w  #  L  L  g  P  O  Q  a  f  c  R  f  N  k  T',
    'U  U  U  U  g  P  /  Q  a  f  c  R  f  S^ k  Tv',
    'Uv e  b  U  g  V^ V  a< a  f  c  R  f  S  k  k',
    'h  e  bv U  g  V  V  /  f  f  cv d^ f  S  S  k',
    'h  e  e> U  g  g  g  g  fv d  d  d  g  g> S  k',
    'h  h> j  j  j  j  j  g  g  g  g  g  g  /  S  k',
    's  q  j  n  i< i  i  i  i  u  u  u  u  u  S  k',
    's  q  jv n  l  l  l  l  l  u  k< k  k  k  k  k',
    's  q  t  n  lv r  r  r  l  u  m  m  m  m  m> v',
    's  q  t  nv /  o< o  r  l  u  m  p< p  p  p  v',
    's  qv t  t  t  r< r  r  l  u  m  m  m  m  m  v',
    's  s  s  s> t  t  t  t  t> u  u  u  u  u  u> vv',
  ],
  { revision: 1, tier: 'hard', curls: true, locks: { A: 'I', L: 'f', r: 'g' } },
);

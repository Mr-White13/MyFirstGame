import { levelFromMap } from './levelMap';

/** Level 468 — World 5, normal level: portals, mirrors, core, generated from tools/level-plan.json (seed 56710, attempt 6), score 73 (Very hard). */
export default levelFromMap(
  468,
  [
    'u^ v< v  v  v  v  v  v  v  A  D  w< w  w  w  x^',
    'u  u  u  u  y< y  y  y  v  A  D  @0 z  z> w  x',
    'H  H  H  H  H  H  @1 y  A< A  D  G  z  B^ w  x',
    'H  C< C  @2 F  F  F  y  y  D< D  G  z  B  w  x',
    'H  E^ C  F< F  C  F  \\  y  #  #  G  z  B  w  x',
    'H  E  C  C  C  C  F  I  I  I  G< G  z  B  x  x',
    'Hv E  E  E  E  E  F  F  B  I  I  I  I> B  x  J^',
    'm  m  K  K  K  E  E  F  B  B  B  B  B  B  x  J',
    'S  m  Kv #  #  L^ E  F  O  O  O  O  O  O  x  J',
    'S  m  M  M  M> L  E  N  N  N  N  N  N> Ov x  J',
    'S  m  M  T  T  L  E  N  P^ Q< Q  R  R  R> x  x',
    'S  m  M  @1 T  L  L  N  P  c  Q  R  /  a  a  x',
    'Sv m  M  b  T  T> L  \\  P  c  Q  R  R  av x  x',
    'm  m  M  b  b> f  L  L  P  c  Q  e  R  R  R  R',
    'm  M  M  f  f  f  P  P  P  cv Q  e  e  e  e  R',
    'm  m  m  f  f  f  f  f  @0 Q  Q  \\  d  d> ev R',
    'q  q  m  g  g  g  g  f  f^ Q  t  t  t  t  t  t',
    'q  m  m  gv h< h  g  f  f  Q  i  i  i  i> p  t',
    'q  m  j< j  @2 h  k< k  k  k  i  l< l  l  p  t',
    'q  m  \\  j  j  h  n  n  i  i  i  \\  o  l  p  t',
    'q  mv r  r  r  h  h  nv i  /  o< o  o  l  pv t',
    'qv r< r  s< s  s  s  s  s  s  s  s  t< t  t  t',
  ],
  { revision: 1, curls: true, core: 'M' },
);

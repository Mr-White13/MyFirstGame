import { levelFromMap } from './levelMap';

/** Level 477 — World 5, normal level: portals, locks, mirrors (second pass: looser depth, score and CI floors), generated from tools/level-plan.json (seed 107701, attempt 3), score 75 (Very hard). */
export default levelFromMap(
  477,
  [
    'w  w  w  w  w  w  v< v  v  w^ x  x  x  x  x> y^',
    'w  z^ A< A  A  w  w  w  w  w  x  B  B  B  B^ y',
    'C^ z  D^ E< E  #  F  F  F  F  x  H  H  B  B  y',
    'C  z  D  D  D  F< F  F  F  F  x  G^ Hv B  B  y',
    'C  z  z  J  J  J  J  J  J  @0 x  G  @1 B  B  y',
    'C  J  J  J  I< I  I  I  I  I  I  G  y  y  y  y',
    'C  Jv Q  Q  K< K  K  K  G  G  G  G  y  L  L> M^',
    'C  C  Q  N  N  N  N> K  G  O  O  O> L  L  U  M',
    'P^ C  Qv \\  S  S  S  S  S  O  R< R  L  U  U  M',
    'P  C  S< S  S  j  @2 O  \\  O  /  R  /  U  M  M',
    'P  C  C  C  C  j  j  O  O  O  T  T  T> U  U> a^',
    'P  P  P  P  P  P  j  b< b  b  T  c^ a  a  a  a',
    'd^ h  h  i  i  P  j  e< e  b  T  c  c  c  c  c',
    'd  d  h  i  i  P  j  b  b  b  T  T  T  T  T  T',
    'f^ h  h  i  i  P  j  g  g  g  g  g  g  g  g> T',
    'f  hv i< i  i  j< j  g  k< k  T  T  T  T  T  T',
    'f  s  s  s  i  i  i  g  k  k  @1 q  q  q  q  q',
    'f  s  \\  s  s  s  i  g  k  k  q  q  p  p  @2 u',
    'f  n  n  n  n  s  i  g  /  l^ q  t  p  m^ r  u',
    'f  nv #  o^ @0 s  i  g  l  l  q  t  pv m  r  u',
    'f  f  #  o  o  s  i  l  l  /  qv t  r< r  r  u',
    's< s  s  s  s  s  i  i  i  i  t< t  u< u  u  u',
  ],
  { revision: 1, curls: true, locks: { a: 'G', g: 'u', x: 'q', M: 'b' } },
);

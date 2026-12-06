import { levelFromMap } from './levelMap';

/** Level 457 — World 5, normal level: twins, locks, armor (second pass: looser depth, score and CI floors), generated from tools/level-plan.json (seed 105707, attempt 3), score 79 (Very hard). */
export default levelFromMap(
  457,
  [
    'V  y  y  y> E  E  E  z  z> F  F  F  C  C  C  A^',
    'V  y  D  D  D  D  E  z  B< B  B  F  C  A  Cv A',
    'V  y  Dv y  y  D  Ev z  z  z  z  F  F> A  A  A',
    'V  y  y  y  G  G  G  G  G  G  I  I  I  I  I  I',
    'V  G< G  G  G  K  K  K  K  G  Q  Q  Q  H  H> Iv',
    'V  V  J< J  J  Kv L< L  K  G  G  G  Q  H  c  c',
    'M^ V  V  V  J  S  J  J  N< N  N  N  Q  H  c  .',
    'M  R  R  V  J  S  J  T  T  O< O  N  Q  H  c  c',
    'M  M  R  V  J  S  J  T  P< P  O  N  Qv H  U  c',
    's  R< R  V  J  Sv J  Tv W  P  O  N  H  H  Uv c',
    's  s  V< V  J  J  J  W  W  P  O  N  b  b  c  c',
    'a  s  e  e  W< W  W  W  X^ P  P  N  N  b  c  d',
    'av s  e  f  f  f  f  w  X  X  X  X  b< b  cv dv',
    's  s  ev fv i  i  f  w  g< g  h< h  h  h  h  h',
    's  k  k  i< i  i  f  w  x  g  g  g  g  g  g  h',
    's  k  l  l  l  i  f  w  x  x  j< j  j  j  h  h',
    's  k  l  i  i  i  w  w  t  x  x  x  x  j  h  n',
    's  kv lv i  i  i  w  o  t  u  p  m^ x  j  h  nv',
    's  s  s  s  s  s  w  o  t  u  p  m  x  j  h  h',
    'r  r  r  r  r  s  w  ov t  u  pv m  x  j  j  h',
    'r  q< q  q  rv sv w  t< t  u  u> m  x  v  v> h',
    'w< w  w  w  w  w  w  x< x  x  x  x  x  h  h  h',
  ],
  { revision: 1, curls: true, armored: ['h', 'z', 'V'], twins: [['o', 'K'], ['t', 'M'], ['E', 'T'], ['J', 'W']], locks: { N: 'y', O: 'Q', R: 'C', V: 'z' } },
);

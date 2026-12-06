import { levelFromMap } from './levelMap';

/** Level 437 — World 5, normal level: twins, mirrors, armor, generated from tools/level-plan.json (seed 53604, attempt 7), score 78 (Very hard). */
export default levelFromMap(
  437,
  [
    'R  R  R  R  R  A  A  A  A  A  A> B  B> D  D  D',
    'E  E  E  E  R  A  #  B  B  B  B  B  C  C  C> Dv',
    'Ev K  N  R  R  A  A  A  A  A  F  F> C  G^ Q  Q',
    'K  K  N  R  H  H  H  H  H> I^ F  P  C  G  J^ Q',
    'Kv M  N  R  H  L^ I  I  I  I  F  P  C  G  J  Q',
    'M  M  N  R  /  L  I  a  a  a  F  P  G  G  J  Q',
    'Mv N< N  R  O^ L  I  a  W  W  W  P  P> J  J  Qv',
    'L  R< R  R  O  L  I  a  W  X  X  X  S^ J  m  m',
    'L  L  L  L  L  L  I  a  W  T< T  X  S  J  m  Y',
    'd  Z  Z  U^ V^ I  I  a  Wv #  T  Xv S  J  m  Y',
    'd  c  Z  U  V  I  g  a  a  #  T  S  S  J  m  Yv',
    'd  c  Zv U  V  I  g  /  av #  T  b  b> J  m  m',
    'd  c  c> U  V  I  g  e  e  T  T  b  i  i  i  m',
    'dv V  V  V  V  I  g  g  ev h  h  b  i  f^ i  m',
    'I  I  I  I  I  I  \\  gv \\  h  hv b  i  f  iv m',
    'j  j  j> k  k  k  k  k  k  k  k> b  b  b  p  m',
    'j  l  l  l  l> r  r  n  n  n  n  n  n  b  p  mv',
    'j  j  j  r  r  r  n< n  o< o  \\  o  o  b  p  p>',
    'q  q> j  r  t  t  t  t  t  o  o  o  z  z  z  z',
    'q  x  j  rv \\  s< s  s  tv v  v  v  /  u^ y  z',
    'q  x  j  x  x  x  x  x  x  vv u  v  v  u  y  z',
    'q  x  x  x  w< w  w  w  x  x> u  u  u  u  yv zv',
  ],
  { revision: 1, curls: true, armored: ['i', 'p', 'y'], twins: [['a', 'P'], ['o', 'B'], ['A', 'W'], ['I', 'X']] },
);

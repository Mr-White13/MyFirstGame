import { levelFromMap } from './levelMap';

/** Level 334 — World 4, walls and mirrors level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 33102, attempt 2), score 75 (Very hard). */
export default levelFromMap(
  334,
  [
    'w< w  w  w  w  w  x< x  x  x  J  J  J  J  J  J',
    'y< y  y  y  \\  w  z< z  A^ x  J  B  B  B  M  M',
    'E  E  E  y  w  w  A  A  A  x  J  B  C  Bv C^ M',
    'E  D^ E  y  y  E^ A  x  x  x  J  B  C  C  C  M',
    'E  D  E  E  E  E  I  I  I  J  J  B  F  F  F> M',
    'E  D  \\  H  H  H  I  U  U  J  F  F  F  /  G^ M',
    'E  D  H< H  I< I  I  U  J< J  K  K  K  K> G  M',
    'D  D  L^ O  O  O  #  U  U  U  #  #  G  G  G  Mv',
    'D  N^ L  Ov P^ T  T  T  Q^ U  c  R  R  R  R  R>',
    'S^ N  L  e  P  Tv i  i  Q  U  c  c  c  c  c  c',
    'S  N  L  e  P  \\  i  Q  Q  U  U  U  U  U  U> c',
    'S  N  L  e  P  P  i  V  V  V  V> \\  a^ b  b> cv',
    'S  N  d^ ev \\  P  i  V  f  f  f  f> a  b  q  q',
    'g^ h^ d  d  d  i< i  V  V  V  t  t  a  b  b  q',
    'g  h  h  h  h  j  j  j  j> V  V  t  a  q  q  q',
    'g  g  k  k> h  j  t  t  t  t  t  t  a  q  r  r',
    's  g  g  g  g  j  t  a  a  a  a  a  a  q  r  r',
    's  l< l  \\  g  j  t  a  m  m  m  m  m> q  r  r',
    's  n^ l  n  g  j  t  a  #  o  o  o  o  q  r  r',
    's  n  l  n  g  j  t  a  #  ov p  p> o  qv /  rv',
    'sv n  n  n  g  \\  t  t> u  u  u  u  o  o  o  o',
    'g  g  g  g  g  u< u  u  u  v< v  u  u  u  u  o',
  ],
  { revision: 1, curls: true },
);

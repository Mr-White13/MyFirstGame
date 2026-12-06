import { levelFromMap } from './levelMap';

/** Level 474 — World 5, normal level: twins, mirrors, locks (second pass: looser depth, score and CI floors), generated from tools/level-plan.json (seed 107412, attempt 19), score 76 (Very hard). */
export default levelFromMap(
  474,
  [
    'u< u  G  G  G  G  G  v< v  v  w  w  w> x  x  x>',
    'D  u  G  A  A  A  G  y< y  v  w  x  x  x  z< z',
    'D  u  A< A  B< B  G  C^ y  v  v  x  F  F  F  F',
    'Dv u  B  B  B  B  G  C  y  E^ v  v  v  v  v  Fv',
    'u  u  G< G  G  G  G  C  y  E  E  E  E  E  v  K',
    'u  L  L  L  L  L  L  C  y  E  E  E  E  E  v  K',
    'u  L  d  d  d  d  L  C  y  H^ I< I  I  I  I  K',
    'u  L  d  M  M  d  L  J^ \\  H  H  H  c  c  K< K',
    'u  Lv d  Mv M  d  L  J  N  N  N> H  c  c  c  c',
    'u  /  d  d  M  d  L  J  N  Q  Q  Q  Q  Q  O^ c',
    'u  u  u  d  e  e  L  J  N  Q  P  P  P  P> O  c',
    'T  f  \\  d  e  e  J  J  N  Q  Q  Q  Q  Q> O  c',
    'T  f  e  d  e  e  J  R< R  R  R  S  S> O  O  c',
    'Tv f  e  d  e  e  J  a  a  a> R  S  b  b  b> cv',
    'f  f  e  dv e  ev J  a  S  S  S  S  n  n  n  n',
    'fv /  e  e  e  J  J  a  l  l  l  l  n  g< g  n',
    'o  h  h  h> J  J  /  a  l  l  l  l  n  n  g  n',
    'o  h  i< i  J  j< j  a  l  l  l  l  k< k  g  n',
    'o  m  m  i  J  r  j  a  a  l< l  j  j  k  g  n',
    'o  mv /  i  J  r  j  j  j  j  j  \\  j  #  #  nv',
    'ov i  i  i  J  r  p< p  #  #  j  j  j  s  s  s',
    'q< q  q  q  r< r  s< s  s  s  s  s  s  s  t< t',
  ],
  { revision: 1, curls: true, twins: [['m', 'H'], ['n', 'R'], ['s', 'w'], ['E', 'M']], locks: { c: 'j', x: 'e', B: 'l', N: 'd' } },
);

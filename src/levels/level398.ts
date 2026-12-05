import { levelFromMap } from './levelMap';

/** Level 398 — World 4, mixed level: a Core Arrow behind mirrors and bombs, full board, long arrows, generated from tools/level-plan.json (seed 39801, attempt 5), score 74 (Very hard). */
export default levelFromMap(
  398,
  [
    'Q  Q  Q  Q  Q  a< a  Q  Q  Q  Q  Q  Q  b< b  b',
    'l  l  l  l  Q  Q  Q  Q  c< c  c  c  Q  Q  Q  Q>',
    'l  l  l  l  l  s  s  s  d^ e< e  c  f^ g< g  g',
    'q  q  q  q  l  \\  h^ s  d  i^ e  c  f  j^ \\  g',
    'q  k< k  k  lv m  h  s  d  i  i  c  f  j  j  j',
    'q  h  /  k  k  m  h  s  s  s  i  c  f  \\  o^ j',
    'q  h  m< m  m  m  h  s  s  s  i  c  f  o  o  j',
    'q  h  h  h  h  h  h  s  s  s  i  c  #  o  j  j',
    'q  q  q  q  v  s  s  s  s  s  i  n^ #  o  o  n',
    'p  p  p> q  v  s  i  i  i  i  i  n  n  n  n  n',
    'q< q  q  q  v  s  i  r< r  r  y  y  y  y  y  y',
    'v  v  v  v  v  sv i  t< t  r  y  u< u  u  u  y',
    'vv w< w  N  N  N  i  x  t  x^ y  z  z  A^ B  y',
    'E  E  w  N  F  N  i  x  x  x  y  z  A  A  B  y',
    'E  C  w  N  F  /  i  i  y< y  y  zv A  B< B  y',
    'E  Cv w  N  F  I  D  i  #  #  #  y  y  y  y  y',
    'E  E> \\  N  F  I  D  i  i  i  i  L  M  M  M  M',
    'N  N  N  N  F  I  D  D  K  K  P  L  M  H  H  M',
    'N  F< F  F  F  I  G^ D  D  K  P  L  M  M  H  M',
    'N  I  I  I  I  I  G  G  Dv K  P  L  H< H  H  M',
    'N  Iv J< J  J  J  J  J  K< K  P  L  L  L  L> Mv',
    'N  N  N  N  N> O  O  O  O  O> P  P  P  P  P  P>',
  ],
  { revision: 1, curls: true, core: 'p', bombs: ['v', 'C', 'D'] },
);

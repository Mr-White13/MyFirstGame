import { levelFromMap } from './levelMap';

/** Level 432 — World 5, normal level: twins, portals, generated from tools/level-plan.json (seed 53103, attempt 3), score 76 (Very hard). */
export default levelFromMap(
  432,
  [
    'L  z  z  z  z  w< w  w  w  w  w  x< x  y< y  x',
    'L  zv A^ B< B  A  F  F  F  F  F  F  x  C^ y  x',
    'L  J  A  A  A  A  F  D  D  D  D  D> x  C  y  x',
    'L  J  J  J  E  E> Fv D  G  G> I  I  x  C  y  x',
    'L  H< H  J  E  K  K  D  G  G  Iv I  x  y  y  x',
    'L  J< J  J  E  E  Kv D  D  D  D  D  x  x  x  x',
    'Lv @0 Q  Q  Q  Q  Q  Q  R  R  @1 D  M< M  N  N>',
    'e  O^ P< P  P  P  @2 Qv Rv T  T  D  D  M  N  S^',
    'e  O  V  V  V  V  V  V  T< T  M  M  M  M  N  S',
    'e  O  V  U  U  U  U> V  V> h  h  h  h  h  N  S',
    'e  O  b  b  b  b  b  b  r  h  f  f  f  h  N  S',
    'e  a< a  a  a  a  a  bv r  h  f  c^ f  h  N  d^',
    'e  e  e  e  e  e  a  r  r  h  c  c  f  h  @2 d',
    'q  q  q  q  q  e  a  r  i  h  c  @0 f  h  h  d',
    'q  e< e  e  e  e  a  r  i  h  j  j  fv l  h  d',
    'q  @1 g< g  g  g  a  r  i  i  i  j  l  l  hv d',
    'q  a  a  a  a  a  a  r  r  r  iv jv l  d  d  d',
    'q  a  k< k  k  t  t  t  t  r  m  l< l  d  n  n',
    'q  q  q  q  q  t  r  r  r  r  m  m  m  m  m> nv',
    'p  p  p  p  q  t  r  o  o  o  o> u  v  v  v  v',
    'pv q< q  q  q  t  rv o  o  o  o  u  v  s  s> v',
    't< t  t  t  t  t  u< u  u  u  u  u  vv s  v  v',
  ],
  { revision: 1, curls: true, twins: [['b', 'Q'], ['f', 'E'], ['i', 'O'], ['s', 'M']] },
);

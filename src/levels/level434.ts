import { levelFromMap } from './levelMap';

/** Level 434 — World 5, normal level: portals, mirrors, armor, generated from tools/level-plan.json (seed 53309, attempt 0), score 75 (Very hard). */
export default levelFromMap(
  434,
  [
    'F  z  z  z  z  t^ u< u  v< v  D  D  D  D  D  D',
    'F  w< w  /  z  t  A  u  x^ v  v  v  v  v  /  D',
    'F  /  w  z  z  t  A  u  x  x  x  x  x  x  G  D',
    'F  w  w  z  t  t  A  u  l  y  y  y  y> x  G  D',
    'F  w  z< z  t  A< A  u  l  y  E  G  G  G  G  D',
    'F  w  w  B^ t  t  t  u  l  y  E  G  C  C> /  Dv',
    'F  B  B  B  #  #  t  t  l  y  Ev G  C  Q  Q  Q',
    'F  F  F  F  F  F  F> t  l  @0 G< G  C  Q  H^ Q',
    'I  I  I  J  J  #  K  t  l  l  l  l  M  M  H  Q',
    'Iv /  J< J  O  #  K  K  K> L  L> l  M  M  M^ Q',
    'N  N  N  N  O  #  L  L  L  L  @1 l  l  M  M  Q',
    'N  R  @2 Nv O  O> L  P  P> g  g  b  l  M  M  Qv',
    'N  R  R> S  S> L  L  P  a  a> g  b  l  l  l  l',
    'N  o  @0 S  .  L  P  P  a  g  g  b  b  b> c^ l',
    'N  o  d^ S  e< e  P  f< f  g  c  c  c  c  c  l',
    'N  o  d  S  h  e  P  P  f  g  g  g  g  g  g> l',
    'o  o  S  S  h  h  h> f  f  i  i  i  i  i  i> l',
    'o  m  m  m  m  m  m  f  j< j  k  k  k  k  k> lv',
    'o  mv r  r  r  r  n^ f  f  j  k  s  s  s  s  s',
    'o  r  r  @1 p  r  n  n  f  f  k  s  /  q  q  s',
    'ov p< p  p  p  r  /  n  n  @2 k  s  s  s  qv s',
    'r< r  r  r  r  r  s< s  s  s  s  s  s  s  s  s',
  ],
  { revision: 1, curls: true, armored: ['D', 'K', 'S'] },
);

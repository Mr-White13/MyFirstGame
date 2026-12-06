import { levelFromMap } from './levelMap';

/** Level 472 — World 5, normal level: twins, portals, core, generated from tools/level-plan.json (seed 57101, attempt 4), score 78 (Very hard). */
export default levelFromMap(
  472,
  [
    'r  r  r  t  r  r  r  r  r  r> s  s  s  s  s  s>',
    'r  t^ r  t  r  z  z  @0 u^ @1 s  B  x  x  x  v^',
    'r  t  t  t  r  z  A  A  u  K  s  B  w  w> x  v',
    'r  y  y  y  r  z  u  A  u  K  s  B  x< x  x  v',
    'r  y  @2 yv r  zv u  A  u  K  s  B  B  B  B  v',
    'r  r  r  r  r  L  u  Av u  K  s  s  B  B  Bv v',
    'L  L  L  L  L  L  u  u  u  K  K  s  v  v  v  v',
    'L  C^ J  J  J  J  J  J  D  D> K  K  v  E  E> F^',
    'L  C  J  H  H  H  H  J  D  q  q  K  v  G< G  F',
    'L  C  J  Hv I  I> H  Jv D  D  q  K  v  v  G  F',
    'L  C  J  N  N  N  N  h  h  h  q  K  K  K> F  F',
    'L  L  L> N  M  M> Nv h  a  h  q  O  O  O  O> P^',
    'Q< Q  h  h  h  h  h  h  av h  q  g  g  g  @1 P',
    'Q  Q  h  m  m  m  m  m  h  h  q  f  f  g  P  P',
    'Q  Q  h  m  b  b> @0 m  h  j  q  f  e  g  g  c^',
    'Q  Q  h  m  b  d< d  m  h  j  q  f  ev f^ gv c',
    'Q  Q  hv m  b  i  d  m  h  j  q  f  f  f  c  c',
    'Q  Q  m  m  b  iv d  m  h  jv q  n  n  n  n  k^',
    'l^ b  m  b  b  d  d  m  h  @2 q  n  k  k  n  k',
    'l  b  mv b  p  p  p  p  p  p  q  n  n  k  n  k',
    'l  b  b  b  p  p  p  p  p  p  q  q  nv k  n  k',
    'l  o  o  o  o> p  p  p  p  p  p> q  q> k  k  k',
  ],
  { revision: 1, curls: true, core: 'C', twins: [['f', 'g'], ['n', 'x'], ['B', 'Q'], ['H', 'K']] },
);

import { levelFromMap } from './levelMap';

/** Level 365 — World 4, one-life lock level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 35500, attempt 29), score 78 (Very hard). */
export default levelFromMap(
  365,
  [
    'F  z< z  K  N  P  P  P  P  P  A  A  A  A> B  B>',
    'F  C^ z  K  N  D  D  D  D> P  A  Q  Q  Q  B  E^',
    'F  C  z  K  N  D  H  H  H  P  A  A  A  Q  E  E',
    'Fv z  z  K  N  G^ H  I  Hv P  P  I^ A  Q  E  J^',
    'R  R  R  Kv N  G  H  I  I  M  P  I  A  Q  E  J',
    'R  L^ N  N  N  G  G  G  I  Mv P  I  A  Q  E  J',
    'R  L  N  N> L  L  X  X  I  I  P  I  Q  Q  E  J',
    'R  L  O  O  O> L  X  V  V  I  Pv I  Q  E  E  Q^',
    'R  L  L  L  L  L  X  V  a  I  I  I  Q  Q  Q  Q',
    'Rv S< S  S  S  S  X  V  a  T< T  T  T  T  T  U^',
    'w  V< V  V  V  S  X  V  a  W  W  W  W  W  W> U',
    'w  w  w  w  V  X< X  V  a  W  Y  Y  Y  Y  Y> U',
    'h  h  h  w  V  V  V  V  av g  g  j  b  b> U  U',
    'h  c^ h  w  d  d  d  d  d> .  g  j  b  e  U  e^',
    'h  c  h  w  n  n  n  f< f  g< g  j  b  e  e  e',
    'h  c  hv w  n  i< i  i  f  f  j< j  b  r  v  v',
    'w  w  w  w  n  k< k  k  k  f  f  f  b  r  p  v',
    'w  x  x  s  n  l^ m^ t  u  b  b  b  b  r  p  v',
    'w  x  s  s  nv l  m  t  u  q  q  q  o^ r  pv v',
    'w  x  s  q< q  l  m  t  u  q  o  o  o  r  r> v',
    'w  x  sv y  q  l  t< t  uv q  o  v< v  v  v  v',
    'wv xv y< y  q  q  q  q  q  q  o  o  o  o  o  o',
  ],
  { revision: 1, lives: 1, curls: true, locks: { A: 'd', W: 'T', X: 'a', Y: 'H' } },
);

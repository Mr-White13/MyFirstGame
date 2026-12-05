import { levelFromMap } from './levelMap';

/** Level 382 — World 4, Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 31708, attempt 19), score 76 (Very hard). */
export default levelFromMap(
  382,
  [
    'S< S  S  S  S  S  T  T  T  T  T> V  V  V  V  V',
    'S  S  S  S  S  S  T  b  b  b  U  U  U  U  U> Vv',
    'S  S  S  S  S  S  a^ bv h  b  b  n  n  n  n  n',
    'l  c^ d^ e^ d  S  a  h  h  f^ b  n  g  g  g  n',
    'l  c  d  e  d  S  a  hv a  f  f  f  g  i< i  n',
    'l  c  d  e  d  d  a  a  a  g< g  g  g  j^ i  n',
    'l  c  d  e  k^ d  l^ r  m< m  m  m  m  j  i  n',
    'l  c  d  k  k  d  l  r  p  p  p  p  m  i  i  nv',
    'l  l  d  d  d  d  l  r  p  o^ m  pv m  y  y  y',
    'q^ l  l  l  l  l  l  rv p  o  m  m  m  y  L  y',
    'q  s< s  C  C  C  t  t  t  t  t> u  u> y  L  y',
    'q  v^ s  C  w^ C  t  x  x> u  u  u  z  y  L  yv',
    'q  v  s  C  w  C  t  u  u  u  z< z  z  y  L  L',
    'q  v  s  C  w  C  t  t  y  y  y  y  y  y  A^ L',
    'q  v  s  C  w  C  M  t  y  B  B  B> F  F  A  L',
    'q  v  C  C  w  Cv M  t  y  B  E  E  E  F  L  L',
    'D^ v  v  v  v  v  M  t  t  B  Ev H  E  Fv L  I',
    'D  G< G  G  G  G  M  Q  t  B  K  H  H  H> L  Iv',
    'D  J< J  J  J  G  M  Q  t  B  K  K  K  K> L  L>',
    'D  G  G  G  G  G  Mv Q  t  B  R  R  R  R  R  R',
    'D  G  N< N  N  N  N  Q  t  O  O  O  O  O> P^ R',
    'D  D  D  D  Q< Q  Q  Q  t  O  P  P  P  P  P  Rv',
  ],
  { revision: 1, curls: true, core: 'r' },
);

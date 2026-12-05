import { levelFromMap } from './levelMap';

/** Level 397 — World 4, locks and keys level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 35800, attempt 12), score 74 (Very hard). */
export default levelFromMap(
  397,
  [
    'u< u  u  u  u  u  v< v  u  u  u  u  u  u  w< w',
    'x^ y  y  y  y> u  u  u  u  z  z  z  z> u  A^ w',
    'x  y  B  B  B  B  B  B  x  z  w  A  A  u  A  w',
    'x  y  B  x  x  x  x  x  x  z  w  A  u  u  A  w',
    'x  y  B  x  z  z  z  z  z  z  w  A  A  A  A  w',
    'x  B< B  x  z  G  G  G  G  G  w  w  w  w  w  w',
    'x  x  x  x  z  G  C< C  C  C  J  J  J  b  D< D',
    'E^ F< F  E  z  G  G  G  G  G> J  H^ J  b  b  b',
    'E  E  E  E  z  I^ K  K  K  K  J  H  H  H  Q  b',
    'z  z  z  z  z  I  O  O  R  K  Jv K  K  K> Q  b',
    'i  N  N  N  N  I  O  I  R  K  K  K  p  p  Q  b',
    'i  L^ M  M> Nv I  Ov I  R  P  P  P  P> p  Qv b',
    'i  L  M  S  S  I  I  I  Rv P  T  T  T  p  b  b',
    'i  L  M  M  Sv i  i  i  i  P  Tv P  j  p  b  h',
    'i  L  L  L  i  i  a< a  i  P  P  P  j  p  bv h',
    'i  i  i  i  i  c^ n  n  i  j  j  j  j  p  p  h',
    'q  q  q  q  c  c  m  n  i  j  o  d< d  d  p  h',
    'q  e< e  q  c  f^ m  n  i  j  o  k  k  d  p  h',
    'g  g> e  q  c  f  m  n  i  j  o  k  l  d  p  hv',
    'g  e  e  q  c  f  m  n  iv jv o  kv lv d  p  t',
    'e  e  q  q  c  c  mv nv r  r  o  o  o  o> pv t',
    'q< q  q  r< r  r  r  r  r  s< s  s  s  t< t  t',
  ],
  { revision: 1, locks: { B: 'G', h: 'c', m: 'L', n: 'I' } },
);

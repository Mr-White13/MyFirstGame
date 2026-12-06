import { levelFromMap } from './levelMap';

/** Level 466 — World 5, normal level: twins, portals, bombs, generated from tools/level-plan.json (seed 56510, attempt 8), score 77 (Very hard). */
export default levelFromMap(
  466,
  [
    'N  N  N  N  N  N  N  N  N  u< u  u  v< v  v  a',
    'N  w^ y  y  y  y  y  x< x  @0 y^ u  z< z  v  a',
    'N  w  w  w  w  w  y  y  y  y  y  u  A  z  v  a',
    'N  @1 H  H  H  w  w  w  w  w  u  u  A  z  A^ a',
    'N  C  C  C  H  H  P  B  B> w  F  F  A  A  A  a',
    'N  N  D  Cv D^ H  P  P  P  w  w  F  a  a  a  a',
    'E^ N  D  D  D  H  L  L  P  F< F  F  a  @2 G  G>',
    'E  N  H< H  H  H  L  I^ P  K  K  K  a  M  G  J^',
    'E  N  N  O  O  O  L  I  P  K  S  Kv a  M  G  J',
    'Q  Q  N  O  R  O  L  L> P  K  S  T  a  Mv G  J',
    'Q  N< N  Ov R  O  P< P  P  K  S  T  a  a  G  G',
    'Q  Q  Q  Q> R  R  R  R  R> K  Sv T  T> a  a> G',
    'e  e  e  e  e  e  e  e  b  b  b  b  b  b> G  G',
    'c  c  c  c  c> g  g  e  b  d  d  d  d> k  k  k',
    'c  g  g  g  g  g  h  e  b  k  k  k  k  k  b  k',
    'c  g  h  h  h  h  h  e  b  b  b  b  b  b  b  k',
    'c  g  h  i  i  l  l  ev f  f  f  f  f> b  b  k',
    'c  gv h  h> i  i> l  f  f  j  j  j> @2 b  b  k',
    'c  l  l  l  l  l  l  f  n  n  n  n  n  n  q  kv',
    'l< l  @0 m< m  m  m  f  nv t  t  t  .  n  q  q',
    'o  o  o> s  p  p> m  f  f  f  t  t  @1 n  n  qv',
    'o  r< r  s  s  s  s  s  s> f  t  t  t  t  t  t>',
  ],
  { revision: 1, curls: true, bombs: ['r', 'x', 'R'], twins: [['e', 'm'], ['h', 'O'], ['o', 'J'], ['M', 'P']] },
);

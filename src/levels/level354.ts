import { levelFromMap } from './levelMap';

/** Level 354 — World 4, mixed level: a Core Arrow among bombs, full board, long arrows, generated from tools/level-plan.json (seed 38600, attempt 10), score 77 (Very hard). */
export default levelFromMap(
  354,
  [
    'E  E  E  E  E  w^ y  y  y  y  w  w  w  w  x< x',
    'E  B  B  B  E  w  yv z  z> y  w  A  C  A  A> x',
    'E  Bv .  B  B  w  w  w  w  y  w  A  Cv A  D^ x',
    'E  F  F  F  F  F  J  J  w  w  w  A  A  A  D  x',
    'Ev Fv G< G  G  F  F  J  H  H  H  H> D  D  D  x',
    'i  i  i  i  i  i  F  J  J  T  D  D  D  N  N  N',
    'i  M  M  M  I^ i  F  F  Jv T  f  K^ L  N  L^ N',
    'i  M  I  I  I  i  Q  F  T  T  f  K  L  L  L  N',
    'i  Mv I  O  O  O  Q  F  T  U  f  K  K  K  K  Nv',
    'i  O< O  O  P^ Q< Q  R^ T  U  f  f  f  f  f  f',
    'i  i  i  i  P  S< S  R  Tv U  U  U> V  V  V  f',
    'h  h  h  i  P  a  S  R  b  b  b  b  b  b  Vv f',
    'h  g  h  i  P  av S  R  bv c  c> d  d  d  d  f',
    'h  g  h  i  P  S  S  c  c  c  p  p  p  p  dv f',
    'h  g  h  i  P  P  e< e  e  e  p  f< f  f  f  f',
    'h  gv hv iv j< j  j  j  j  o  p  p  m  m  m  m',
    'r  r  r  r  r  r  u  u  u  o  v  p  k< k  k  m',
    'r  u  u  u  u  u  u  s  u  o  v  p  l< l  k  m',
    'r  u  s  s  s  s  s  s  u  o  v  p  k  l  k  mv',
    'r  u  s  n  n  n  n  t  u  o  v  p  k  k  k  q',
    'r  u  s  nv n  n  n  t  u  ov v  pv q< q  q  q',
    'rv s< s  t< t  t  t  t  u  u> v  v  v  v  v  v>',
  ],
  { revision: 1, curls: true, core: 'd', bombs: ['B', 'Q', 'U'] },
);

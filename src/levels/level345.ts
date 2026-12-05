import { levelFromMap } from './levelMap';

/** Level 345 — World 4, one-life mirror level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 33500, attempt 2), score 75 (Very hard). */
export default levelFromMap(
  345,
  [
    'F  F  F  F  F  F  A  A  A  A> B  B  B  B  B  B>',
    'C  C  C> D^ E^ F  A  F^ /  B  B  H  H  H  H  G^',
    'D  D  D  D  E  F  F  F  N  N  N  H  H  H  H> G',
    'D  O  O  I  I  I  I  I  N  I^ N  G  G  G  G  G',
    'D  J^ O  I  K  K  K> I  I  I  N  N  N  N  N  L^',
    'D  J  O  I  K  M  M  M> /  a  a  a  a  a  Nv L',
    'D  /  Ov I  K  M  P  P  P> a  U  U  Q^ a  a  L',
    'D  D  D  I  K  K  #  .  R^ a  U  S^ Q  #  a  L',
    'T  T> D  D  D  K  R  R  R  a  U  S  Q  W  a  L',
    'T  T  T  T  D  K  c  \\  a  a  U  U> Q  W  a  L',
    'b  b  \\  K  D  K  c  V^ a  Z  Z  Z  Q  Wv a  L',
    'b  X< X  K  K  K  c  V  a  Z  Y^ Zv Q  Q  av L',
    'bv c< c  c  c  c  c  j  j  j  Y  L  L  L  L  L',
    'e  e  e  e  e  e  j  j  n  k  Y  L  l  l  g  d^',
    'ev f^ \\  h  h  h  j  \\  n  k  Y  L  L  l  gv d',
    'x  f  f  hv i^ h  jv q  n  k  k  k> L  lv \\  d',
    'x  m^ f  f  i  i  i  q  n  #  #  p  p  p  p  d',
    'x  m  s  s  r  q  q  q  n  n> p  p  o^ w  pv d',
    'x  m  m  s  r  qv v  v  v  v  v  v  o  w  \\  d',
    'x  r< r  sv r  t  t  t  t  t  t> v  o  w  d  d',
    'x  u^ r  r  r  t  y  z  z  z  z  vv o  w  d  w^',
    'xv u  u  u  y< y  y  z  z  z> o  o  o  w  w  w',
  ],
  { revision: 1, lives: 1, curls: true },
);

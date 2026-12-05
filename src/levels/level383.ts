import { levelFromMap } from './levelMap';

/** Level 383 — World 4, walls and mirrors level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 33718, attempt 5), score 75 (Very hard). */
export default levelFromMap(
  383,
  [
    'D  D  D  D  D  D  s< s  s  s  v  v  v  v  v  v',
    'D  Q  Q  Q  Q  t^ v  v  v  v  v  u  u  u  u> v',
    'D  Q  t  t  t  t  vv w^ A  A  \\  u  x< x  x  v',
    'D  Q  t  y< y  y  y  w  A  B  B  B  z^ .  x  v',
    'D  Q  t  t  t  t  y  y  Av Bv C^ B  z  x  x  v',
    'Dv Q  Q  Q  Q  Q  Q  y  J  J  C  E< E  x  F^ v',
    'I  I  I  I  I  I  Q  y  y  J  C  G^ E  E  F  H^',
    'Iv g  g  g  g  I  Q  O  O  Jv C  G  /  E  F  H',
    'g  g  K< K  g  I  Q  Q  O  P  C  G  G  F  F  H',
    'd  #  L  K  g  I  M  Q  O  P  C  \\  G  #  #  H',
    'd  #  Lv K  g  I  Mv Q  O  P  P  G  G  H  H  H',
    'd  K  K  K  g  I  I  Q  O  .  P  G  R  H  N< N',
    'd  K  /  g  g  e  I  Q  Ov P< P  R  R  H  c  N',
    'd  K  K  g  b  e  I  Qv R< R  R  R  #  H  c  N',
    'd  a< a  g  bv e  I  I  I  I  I  I  H  H  cv N',
    'dv n  a  g  e< e  f< f  H  H  H  H  H  N  N  N',
    'n  n  a  gv \\  a  a  f  H  h  h  h  h> r  r  r',
    'n  i  a  a  a  a  /  f  h  h  r  r  r  r  m  r',
    'n  i  j  j  j  j  j  h  h  r  r  \\  l  l  m  r',
    'n  i  j  k  k  k  j  h  r  r  p  l  l  m  m  r',
    'n  iv jv k  o  kv j  h  /  p  p  lv \\  mv q  r',
    'nv o< o  o  o  j  j  h  h  pv q< q  q  q  q  rv',
  ],
  { revision: 1 },
);

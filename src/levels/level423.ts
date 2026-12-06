import { levelFromMap } from './levelMap';

/** Level 423 — World 5, normal level: twins, mirrors, generated from tools/level-plan.json (seed 52201, attempt 1), score 75 (Very hard). */
export default levelFromMap(
  423,
  [
    'w^ z  z  z  z  z  z  F  F  F  F  F  x  x  x  x>',
    'w  z  y  y  y  y> zv F  A  A  A  A> x  B^ C^ B',
    'w  D< D  D  w  w  w  F  A  E< E  /  x  B  C  B',
    'w  D  D  D  w  F< F  F  A  A  E  E  x  B  B  B',
    'w  D  D  D  w  G^ J  H  H  H  H  E  x  x  x  x',
    'w  w  w  w  w  G  J  J  H< H  H  E  E  E  E  x',
    'G  G  G  G  G  G  N  J  I^ .  /  L  L  L  E  x',
    'p  S  S  S  S  S  N  J  I  O  J^ L  K^ Lv E  x',
    'p  b  b  b  b  S  N  J  I  O  J  K  K  x  E  x',
    'p  M< M  M  b  S  Nv J  I  Ov J  K  \\  x  x  x',
    'p  p  g  M  b  S  /  J  J  J  J  K  Q  P  P> Q^',
    'R^ p  g  g  b  S  c  c  c  c  c  K  Q  Q  Q  Q',
    'R  p  e  g  b  Sv c  T< T  T  /  U^ V  \\  V^ a^',
    'R  p  e  g  b  b> c  c  c  c  c> U  V  V  V  a',
    'R  p  e  g  #  d  d  d  d> i  i  U  f  f  f  a',
    'p  p  ev g  #  d  r  r  r  r  i  U  U  U  fv a',
    'p  g< g  g  h< h  h  h  #  r  iv v  v  v  v  v',
    'p  l  l  j^ n  .  h  h  #  r  r  r  r  r  r  v',
    'p  l  j  j  n  n  n  n  n  n  o  o  o  k^ r  v',
    'p  l  l  l> m  m  m  m  m> nv ov k  k  k  r  v',
    'p  p> \\  t  t  t  t  t  u  u  q  q  q  q> rv v',
    's  s  s  s  s  s  s> t  t> u  u  u  u  u  u> vv',
  ],
  { revision: 1, curls: true, twins: [['h', 'S'], ['l', 's'], ['m', 'n'], ['J', 'N']] },
);

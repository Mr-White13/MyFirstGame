import { levelFromMap } from './levelMap';

/** Level 459 — World 5, hard level: twins, portals, mirrors, locks (second pass: looser depth, score and CI floors), generated from tools/level-plan.json (seed 105911, attempt 13), score 78 (Very hard). */
export default levelFromMap(
  459,
  [
    'S  L  L  L  L  L  z  z  z> A  A  A> G  G  G  G',
    'S  B^ C  C  C> L  z  z  D^ A  E  E> G  /  v  Q',
    'S  B  B  F^ /  L  J  /  D  A  A  A  G  G> v  Q',
    'S  S  B  F  F  L  J  H^ D  D  D  D  D  D  v  Q',
    'I^ S  O  O  F  L  J  H  J^ K  K> /  Y  D  v  Q',
    'I  S  S  O  F  Lv J  J  J  K  V  M^ Y  D  v  Q',
    'I  N^ S  Ov @0 P  P  P> K  K  V  M  Y  D  v  Qv',
    'I  N  S  P  P  P  R^ U  U  U  V  M  Y  D  v  v',
    'I  N  Sv R  R  R  R  U  T^ Uv V  V> Y  D  D  v',
    'I  N  @1 W  W  W  W  W> T  d  @2 X^ Y  Y> D  v',
    'i  i  i  i  i  i  a< a  T  d  e  X  X  /  D  v',
    'i  b^ c< c  #  i  i  i  T  d  e  e  X  D  D  v',
    'i  b  j  c  #  n  \\  i  T  d  d> e  X  D  v  v',
    'i  b  j  c  #  n  g  i  T  e  e  e  @1 D  v  h',
    'i  b  j  j  j  n  g  g  @0 ev f  f> q  q  v  h',
    'i  i  i  i  j  n  n  g  g  g> f  p  p  q  v  hv',
    'r  r  r  iv j  w  n  k  k  k  f  u  p  q  v  v',
    'r  m  r  /  jv w  n  k  y  kv f  u  p  q  l^ v',
    'r  mv r  r  s  w  n  n> y  y  f  u  p  q  l  v',
    'r  o  o> r  s  w  x  @2 t  y  f  u  pv qv l  v',
    'rv s< s  s  s  w  x  t< t  y  #  uv l  l  l  vv',
    'w< w  w  w  w  w  x  x  x> y  y  y  y  y  y  y>',
  ],
  { revision: 1, tier: 'hard', curls: true, twins: [['j', 'K'], ['u', 'R'], ['w', 'X'], ['F', 'S']], locks: { r: 'U', x: 'T', J: 'd', Y: 'e' } },
);

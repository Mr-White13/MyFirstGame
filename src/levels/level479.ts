import { levelFromMap } from './levelMap';

/** Level 479 — World 5, hard level: twins, portals, mirrors, bombs, generated from tools/level-plan.json (seed 57805, attempt 9), score 77 (Very hard). */
export default levelFromMap(
  479,
  [
    'v  v  v  v> w^ x  x  x  x  x> D  D  D  G  G  G',
    'v  y< y  y  w  x  z  z  z  z> x  x  D  G  A^ G',
    'B^ J  J  w  w  x  x  x  x  x  x  D  D  G  A  G',
    'B  C^ J  F  F  F  F  @0 D< D  D  D  E^ G  A  A',
    'B  C  J  Fv K  K  K  K  K  K  K  @1 E  G  G  G>',
    'B  C  J  J  K  H< H  H  H  I^ K  M  E  E  E  E',
    'B  C  @2 J  J  J> I  I  I  I  K  M  M  M  M  E',
    'B  B  B  b  b  b  b  b  S  S  K  K> L  L> M  E',
    'P  P  \\  b  N  N  N  b  S  \\  L  L  L  \\  Mv E',
    'P  b  b  b  Nv g  N  b  S  T  T  T  O  O  O> E',
    'Pv Q< Q  Q  Q  g  N  b  S  T  c  c  O  R^ \\  E',
    'a  a  a  \\  Q  g  N  b  Sv T  T> c  O  R  R  U^',
    'av .  a  Q  Q  g  N  bv c< c  c  c  O  U  U  U',
    'j  a  a  d< d  g  N  e< e  e  e  e  O  f  f> u',
    'j  i  p  p  g< g  h< h  h  h  #  e  e  f  #  u',
    'j  i  i  p  k  k  k  k  k  h  #  l  e  f  #  u',
    'j  j  iv p  k  n  n  n  k  h  e  l  e  f  #  u',
    'm  jv \\  p  kv @1 o  n  n  h  e  lv e  f  f  u',
    'mv r  r  p  n< n  o  o> n  h  e  e  e  f  f  u',
    'r  r  @2 p  /  n  n  n  n  h  h  h  h  h  h  u',
    'r  p< p  p  t  t  t  t  t  t  @0 q< q  q  h  u',
    'r  r  r> t  t  s  s  s  s> t  t  t  t  t  t> uv',
  ],
  { revision: 1, tier: 'hard', curls: true, bombs: ['d', 'J', 'M'], twins: [['a', 'h'], ['c', 'U'], ['j', 'k'], ['H', 'P']] },
);

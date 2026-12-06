import { levelFromMap } from './levelMap';

/** Level 484 — World 5, hard level: twins, portals, mirrors, armor, generated from tools/level-plan.json (seed 58305, attempt 17), score 77 (Very hard). */
export default levelFromMap(
  484,
  [
    'z^ A^ J  B  B  B  B  B  B> C  C  C  C  C  C> D^',
    'z  A  J  J  E  E  E> C  C  C  F^ G  G> H  H> D',
    'z  A  .  J  E  C  C  C  K  #  F  F  F  H  I^ D',
    'z  A  J< J  E  K< K  #  K  V  V  L^ F  H  I  D',
    'z  A  A  A  E  E  K  K  K  Q  V  L  F  H  I  D',
    'z  z  T  A  N  N  N  @0 Q  Q  V  L  H  H  D  D',
    'M  M> T  A  A  @1 N  N> Q  R  V  L  L  L  L  L',
    'M  O^ T  P^ A  A  A  Q< Q  Rv V  S  S  S  S> L',
    'M  O  Tv P  U< U  A  @2 V< V  V  S  W  W  W^ L',
    'M  M  g  P  U  U  A  X  X  X> S  S  W  W  W  L',
    'd  M  g  P  Y  Y  Y> X  /  j  j  a  a  a  /  a^',
    'd  M  g  P  Y  b< b  i  i  i  j  a  c^ a  a  a',
    'dv M  g  P  P  i  i  i  P  i  j  a  c  e^ f^ k',
    'M  M  g  g  P  P  P  P  P  i  j  a  c  e  f  k',
    'g  g  g  g  l  l  l  l  l  i  j  a  c  e  f  k',
    'gv h< h  h  h  h  h  m  l  iv jv @0 c  e  e  kv',
    's  s  s  s  s  \\  m  m  l  l  l  l> c  c  c  c',
    's  t  t  t  m< m  m  n  o  o  @1 y  y  r  /  c',
    's  t  /  t  t  @2 n< n  o  u  u  u  y  r  r  c',
    's  t  t  o< o  o  o  o  o  u  p^ u  y  q^ rv c',
    's  s> tv \\  w  w  w  x  x  uv p  u  y  q  \\  c',
    'v  v  v  v  v  v> w  w> x  x  x  x> y  y> c  c',
  ],
  { revision: 1, tier: 'hard', curls: true, armored: ['t', 'B', 'L'], twins: [['d', 'k'], ['e', 'M'], ['i', 'J'], ['E', 'T']] },
);

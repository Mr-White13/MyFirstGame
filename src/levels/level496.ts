import { levelFromMap } from './levelMap';

/** Level 496 — World 5, hard level: twins, portals, mirrors, locks, armor, generated from tools/level-plan.json (seed 59529, attempt 10), score 77 (Very hard). */
export default levelFromMap(
  496,
  [
    'w^ x< x  x  y< y  y  y  y  y  z  z  z  z  z  z',
    'w  w  w  x  x  x  x  \\  z^ y  z  A< A  A  A  A',
    'B  B  B  B> @0 I  I  z  z  y  z  E  E  E  E  A',
    'B  C< C  C  H  H  I  z  \\  z  z  E  D  D> Ev A',
    'F^ G^ H< H  H  I< I  z  z  z  D  D  D  #  L  A',
    'F  G  @1 G  J< J  J  J  M  K^ N  L< L  L  L  A',
    'F  G  G  G  R  R  M< M  M  K  N  N  N  N  N> A',
    'F  F  /  O< O  R  c  c  c  K  K  K  K  K  K  A',
    'P^ Q< Q  R< R  R  @2 U  c  o  o  S  S  S> K  A',
    'P  T^ Q  U< U  U  U  U  c  c  o  S  h  h  K  K',
    'P  T  Q  Q  V< V  e  b  f  c  o  S  S  h  /  K',
    'P  T  T  Q  d  V  e  b  f  c  o  o  o  h  a^ K',
    'P  P  P  P  d  V  e  bv f  c  c  c> o  h  a  K',
    'k  k  l  d^ d  V  ev f< f  \\  g  g> o  h  h> K',
    'k  p  l  d  d  V  i< i  i  i  g  n  o  o  o  K',
    'k  p  l  d  d  V  V  V  @1 i  i  n  n  \\  o  j^',
    'k  p  l  d  d  \\  m  m  m  m  m  m  n  n  o  j',
    'kv p  l  l  l> q  m  v  v  v  v  m  m> nv ov j',
    'p< p  q< q  q  q  m  v  s  s  s  s  s  s  s  j',
    'r  r  r> @2 r  r  m  v  @0 v  v  v  v  j  sv j',
    'r  t< t  r  r  u^ m  v  v  v  #  #  v  j  j  j',
    'r  r  r  r  u  u  m  m  m  m  m  m  v  v  v  v>',
  ],
  { revision: 1, tier: 'hard', curls: true, armored: ['o', 'B', 'Q'], twins: [['c', 'n'], ['g', 'h'], ['k', 'p'], ['l', 'q']], locks: { m: 'r', o: 'V', N: 'd', S: 'U' } },
);

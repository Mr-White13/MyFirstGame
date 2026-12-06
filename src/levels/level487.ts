import { levelFromMap } from './levelMap';

/** Level 487 — World 5, hard level: twins, portals, locks, bombs, generated from tools/level-plan.json (seed 58610, attempt 1), score 78 (Very hard). */
export default levelFromMap(
  487,
  [
    'z  z  z  w< w  w  w  w  w  x^ y< y  y  x  x  x',
    'z< z  z  @0 D  D  D  D  w  x  x  x  x  x  A^ x',
    'B^ C< C  D< D  E< E  D  w  @1 F  F  F> w  A  x',
    'B  G^ C  C  C  C  E  D  w  w  w  w  w  w  A  x',
    'B  G  H< H  H  C  E  D  D  A  A  A  A  A  A  x',
    'B  G  G  G  H  I^ E  E  D  A  J< J  J  x  x  x',
    'B  @2 S  S  H  I  I  I  D  A  K^ e  J  J  J  J',
    'S  S  S  L^ H  M  M> I  D  A  K  e  e  e  e  J',
    'S  N< N  L  H  M  O  O  D  K  K  O  O> P^ e  J',
    'S  Q^ L  L  H  H  H  O  R^ K  R  O  P  P  e  J',
    'S  Q  S  S  S  S> H  O  R  R  R  O  P  e  e  J',
    'S  Q  S  T< T  H  H  O  O  O  O  O  U^ e  J  J',
    'S  S  S  H  H  H  V  V  V  V  V  V> U  e  J  a^',
    's  s  V  V  V  V  V  b< b  c  c  c> U  e  J  a',
    's  @0 V  d  d  d> f  q  b  c  @2 U  U  e  e> a',
    's  f< f  f  f  f  f  q  b  c  l  l  l  l  @1 a',
    's  j  j  j  j  g< g  q  h^ c  l  i  i  i  i> a',
    's  jv p  p  j  k^ g  q  h  c  l  l  l  l  l> a',
    's  v  v  p  j  k  g  q  h  m< m  n< n  n  n  o^',
    's  v  p< p  j  k  g  qv h  h  m  m  m  m  r^ o',
    'sv v  t^ j  j  k  k  t  r  u  u  u  u  u> r  o',
    'v< v  t  t  t  t  t  t  r  r  r  r  r  r  r  o',
  ],
  { revision: 1, tier: 'hard', curls: true, bombs: ['q', 'L', 'T'], twins: [['b', 'i'], ['f', 'M'], ['m', 'o'], ['K', 'Q']], locks: { j: 'h', l: 't', p: 'c', v: 'V' } },
);

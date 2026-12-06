import { levelFromMap } from './levelMap';

/** Level 413 — World 5, hard level: portals, locks, bombs, generated from tools/level-plan.json (seed 51208, attempt 7), score 78 (Very hard). */
export default levelFromMap(
  413,
  [
    'y  y  y  y  y  y  y> J  J  J  J  J  J  J  J  J',
    'W  W  W  W  W  z^ J  J  A^ B< B  B  B  B  B  J',
    'W  E  F  F  W  z  J  O  A  A  D  C< C  D^ B  J',
    'W  E  E> Fv W  z  J  O  O  A  D  D  D  D  B  B',
    'W  z  z  z  W  z  J  G^ O  H< H  H  I< I  I  I',
    'W  J< J  z  z  z  J  G  O  @0 Q  H  H  H  H  I',
    'W  W  J  J  J  J  J  @1 O  Q  Q  K^ L  L> H  I',
    'M^ W  O  O  O  O  N< N  O  Q  K  K  L  H  H  I',
    'M  W  Ov P  P> O  O  O  O  Q  Q> L  L  R  R> I',
    'M  W  X  X  X  X  d  T  T  R  R  R  R  R  I  I',
    'M  W  X  S< S  S  d  a  T  T> U  U  U  U> I  V^',
    'W< W  Xv j  j  S  d  a  a  a  a> b^ @2 I  I  V',
    'c  c> v  j  S  S  d  d  d> b  b  b  e  e  e> V',
    'c  f^ v  j  S  k  k  k  g  e  e  e  e  g^ h^ V',
    'c  f  v  j  i^ k  @0 k  g  g  g  g  g  g  h  V',
    'c  f  v  jv i  m  m  kv l  l  l  l> o  o  h  V',
    'c  f  v  @2 i  m  l  l  l  t  t  t  o  r  h  h',
    'c  f  v  v  i  mv n< n  x  x  x  t  ov r  p^ h',
    'c  f  s  v  i  w  q^ n  x  p  x  t  u  r  p  h',
    'c  f  s  v  i  w  q  n  x  p  x  t  u  rv p  h',
    'c  c  sv v  @1 w  n  n  x  p  t< t  u  u> p  h',
    'v< v  v  v  w< w  x< x  x  p  p  p  p  p  p  h',
  ],
  { revision: 1, tier: 'hard', bombs: ['l', 'C', 'F'], locks: { w: 'f', x: 'c', L: 'l', S: 'j' } },
);

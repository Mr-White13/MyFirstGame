import { levelFromMap } from './levelMap';

/** Level 429 — World 5, normal level: portals, locks, armor, generated from tools/level-plan.json (seed 52802, attempt 10), score 76 (Very hard). */
export default levelFromMap(
  429,
  [
    'w  B  w^ x  x> y  y  y  y> z  z  z  z  z  z> A^',
    'w  Bv w  x  C  C  C  C> D^ z  E  E  E  E  E> A',
    'w  w  w  x  C  D  D  D  D  z  z  z  z  z  z  A',
    'J  J  x  x  C  D  F^ Q  G  G  G  G  G  G> z  A',
    'J  x  x  @0 C  D  F  Q  H  H> I  I> z  z  z  A',
    'Jv P  C  C  C  D  F  Q  H  N  I  K^ @1 A  A  A',
    'P  P  C  L  L  L  L  Q  L^ N  I  K  K  A  g  g',
    'P  C  C  S  M  M> L  Q  L  N  I  N^ K  A  g  O^',
    'Pv C  @1 S  S  L  L  Qv L  N  I  N  K  A  g  O',
    'R  C  C  R^ Sv L  T^ L  L  N  N  N  K  A  g  g',
    'R  R  R  R  d  L  T  L  j  j  j  A  A  A  U^ g',
    'h  f  f  f  d  L  T  L  j  V^ j  A  @2 a^ U  g',
    'h  f  b^ f  d  L  T  L  c^ V  j  A  a  a  U  g',
    'h  f  b  f  dv L  L  L  c  V  j  e^ a  U  U  g',
    'h  f  b  fv c  c  c  c  c  V  j  e  a  U  @0 gv',
    'h  h> b  c  c  i  i  i  i  i> jv e  a  k  k  k',
    'p  l  l  @2 i  i  e  e  e  e  e  e  a  k  v  kv',
    'p  l  n  l^ i  e  e  u  o  m  m> s  s  k  v  t',
    'p  l  nv l  i  e  e  u  o  m  r  r  s  k  v  t',
    'p  l  l  l  i  i  e  u  o  m  m  r  s  o^ v  t',
    'p  p  p  p  p> i  e  u  o  q  q> rv sv o  v  tv',
    'i  i  i  i  i  i  u< u  o  o  o  o  o  o  v  v>',
  ],
  { revision: 1, curls: true, armored: ['i', 'm', 'q'], locks: { l: 'f', C: 'Q', D: 'u', L: 'p' } },
);

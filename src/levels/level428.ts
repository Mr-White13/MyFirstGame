import { levelFromMap } from './levelMap';

/** Level 428 — World 5, normal level: twins, bombs, generated from tools/level-plan.json (seed 52701, attempt 9), score 77 (Very hard). */
export default levelFromMap(
  428,
  [
    'F  K  K  K  K  K  K  z  z  z  B  y  y  y  y> z^',
    'F  K  A< A  A  A  K  z  B< B  B  y  E  E  C^ z',
    'F  K  D  D  D> A  K  z  z  z  E^ y  y  E  C  z',
    'F  K  A  A  A  A  K  K  K  z  E  E  E  E  C  z',
    'Fv K  A  G  G  G  G  G  G> z  z  C  C  C  C  z',
    'K  K  A  G  G  G  G  G  H  H> z  z  z  z  z  z',
    'K  A  A  G  G  G  G  G  H  I  I  I  I^ J  J  J>',
    'Kv A  L< L  L  L  L  L  H  I  I  I  I  J  M< M',
    'X  A  N^ O^ R  V  P^ L  H  H  H  H  S  Q< Q  Q',
    'X  A  N  O  Rv V  P  L  S< S  S  S  S  P  P  Q',
    'X  A  N  O  O  V  P  L  P  P  P  P  P  P  c  Q',
    'X  A  N  T^ O  V  P  P  P  b  b  b  h  k  c  Q',
    'X  N  N  T  T  V  V  a  a  a  U^ b  h  k  c  Q',
    'X  X  i  i  i  i  Vv a  W< W  U  b  h  k  c  Q',
    'e  Xv i  g  g  i  p  a  a  a> U  bv h  k  cv d^',
    'ev w  f^ g  gv i  p  j  j  j  j  j  hv k  d  d',
    'w  w  f  f  f  iv p  jv n  n  n  n  k< k  d  l^',
    'w  p  p  p  p  p  p  n  n  t  t  t  t  m^ d  l',
    'w  p  q  q  q  q  q  nv q  t  o  o  t  m  d  d',
    'w  p  q  r  r  r  q  q  q  t  ov t  t  m  u  d',
    'w  pv qv rv x  r  s< s  s  t  t> v  m  m  uv v^',
    'wv x< x  x  x  r  r  r  s  s  s  v  v  v  v  v',
  ],
  { revision: 1, curls: true, bombs: ['f', 'm', 'O'], twins: [['d', 'n'], ['j', 'v'], ['H', 'S'], ['I', 'Q']] },
);

import { levelFromMap } from './levelMap';

/** Level 456 — World 5, hard level: portals, locks, armor, bombs, generated from tools/level-plan.json (seed 55503, attempt 10), score 78 (Very hard). */
export default levelFromMap(
  456,
  [
    'm  m  m  m> n  n  n  n  n  n> o  o  o  o  o  o>',
    'm  p< p  @0 n  n  n  n  n  q  o  r  r  r  r  r^',
    'm  s^ p  t  n  n  n  n  n  q  o  r  u^ v  r  r',
    'm  s  p  t  t  t  w^ z  z  q  o  r  u  vv @0 o',
    'm  s  s  @1 s  t  w  w  z  q  o  o  o  o  o  o',
    'm  x^ s  y^ s  t  z< z  z  qv B  B  B  B  B  B',
    'm  x  s  y  s  t  t  t  t> @2 B  Q  Q  Q  P  B',
    'x  x  s  s  s  B  B  B  B  B  B  Q  A^ Q  P  P',
    'x  B< B  B  B  B  K  K  I  I  I  Q  A  C< C  P',
    'x  D^ E  E  E> F^ K  G  I  G^ I  Q  A  A  C  P',
    'H^ D  E  N  N  F  K  G  G  G  Iv Q  J^ A  C  P',
    'H  D  N  N  F  F  Kv L< L  L  Q  Q  J  A  C  P',
    'H  D  N  O  O  O  O  O  O  L  Q  M^ J  A  P  P',
    'H  D  N  N  N  N  N  N> O  O> Q  M  J  A  Pv A',
    'D  D  c  c  c  d  d  Q< Q  Q  Q  M  J  A  A  A',
    'D  R^ c  S  c  d  d  T< T  U  b  M  J  J  J  J',
    'D  R  c  S  c  d  d  d  T  Uv b  M  V< V  V  V',
    'a^ R  c  Sv c  d  i  i> T  T  bv l  l  l  l  l',
    'a  R  @1 c< c  dv i  k  k  k  l  l  e  e  e> l',
    'a  f^ h  h  h  a  i  k  g^ k  l  @2 l  l  l  l',
    'a  f  f  f  hv a  i  k  g  k  l  j  j  j  j  j>',
    'a  a  a  a  a  a  k< k  g  k  l  l  l  l  l  l>',
  ],
  { revision: 1, tier: 'hard', curls: true, bombs: ['f', 'U', 'V'], armored: ['p', 'D', 'H'], locks: { j: 'J', q: 'N', r: 'i', t: 'P' } },
);

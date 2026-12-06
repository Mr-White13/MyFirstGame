import { levelFromMap } from './levelMap';

/** Level 458 — World 5, normal level: portals, core, bombs, generated from tools/level-plan.json (seed 55709, attempt 7), score 76 (Very hard). */
export default levelFromMap(
  458,
  [
    's< s  s  t< t  D  D  x  x  x  x  x  x  u< u  x',
    'v^ w^ s  w  t  D  x< x  y^ z< z  z  x  x  x  x',
    'v  w  w  w  t  D  G  G  y  F  F  z  z  z  @0 A^',
    'v  H  H  t  t  D  B^ G  y  y  F  F  C^ z  E  A',
    'v  H  H  t  @1 Dv B  G  v  v  E^ F  C  F^ E  A',
    'v  H  H  H  H  G< G  G  v  L  E  F  F  F  E  A',
    'v  v  H< H  H  @2 v  v  v  L  E  E  E  E  E  A',
    'I^ v  v  v  v  v  v  J  J> L  Q  A  A  A  A  A',
    'I  K< K  K  L< L  L  L  L  L  Q  Q  Q  Q  Q  M^',
    'I  N^ O^ K  K  K  K  K  K  K  K  P  P  P> Qv M',
    'I  N  O  O  O  O  O  O  P  P  P  P  R^ M  M  M',
    'I  N  O  O  O  O  O  O  P  a  a  a  R  b  b  b',
    'I  N  N  c  c  c  O  O  P  P  P  av R  b  @1 bv',
    'I  I  N  c  f  c  b  b  b  R  R  R  R  b  m  m',
    'e  I  N  N  f  cv d^ g  b  b  b  b  b  b  m  k',
    'ev I  I  I  f  f> d  g  g> d  @0 m  m  m  m  k',
    'q  q  q  q  q  q  d  d  d  d  h^ m  j  r  i^ k',
    'q  j< j  n  n  q  h  h  h  h  h  m  j  r  i  kv',
    'q  l^ j  n  n  q  h  m< m  m  m  m  j  r  i  i',
    'q  l  j  n  n  n> h  o  o  o  o> @2 j  r  p< p',
    'q  l  j  n  n  n  h  j  j  j  j  j  j  r  p  p',
    'qv l  j  j  j  j  j  j  r< r  r  r  r  r  p  p',
  ],
  { revision: 1, curls: true, core: 'i', bombs: ['h', 'B', 'E'] },
);

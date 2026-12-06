import { levelFromMap } from './levelMap';

/** Level 486 — World 5, normal level: portals, core, locks, generated from tools/level-plan.json (seed 58506, attempt 14), score 78 (Very hard). */
export default levelFromMap(
  486,
  [
    'v< v  v  v  v  v  w< w  w  w  w  w  x^ y< y  y',
    'z^ A^ F  F  B^ C  C  C  C  C  C> @0 x  x  I  y',
    'z  A  G  F  B  C  L  L  L  L  D  D> E^ x  I  y',
    'z  A  G  Fv B  C  K  K  H  L  D  E  E  x  I  y',
    'z  A  G  G> B  C  C  K  Hv L  D  E  x  x  Iv J^',
    'z  A  A  A  B  P  @1 K  K> Lv D  E  E  D  J  J',
    'M^ B  B  B  B  P  R  R  R  R  D  D  D  D  J  N^',
    'M  @0 m  m  m  P  R  S  O  O  O  O  O  O> J  N',
    'M  b  b  b  m  Pv R  S  O  N  N  N  N  N  N  N',
    'M  b  Q^ b  m  @2 Rv Sv O  N  T  T  T> U^ N  N',
    'a^ b  Q  b  m  O  O  O  O  N  T  h  h  U  N  N',
    'a  a  a  b  m  m  m  m  m  m  T  T  h  U  N  N',
    'j  j  a  b  b  b  b  b  b> m  m  m  h  U  i  c^',
    'j  d  d> k  k  e^ l  l  o  o  f^ m  h  U  i  c',
    'j  d  g< g  k  e  e  l  .  o  f  m  hv U  iv c',
    'j  d  d  g  k  j^ e  l  o  o  f  m  m  U  c  c',
    'j  k< k  k  k  j  e  lv o  f  f  @2 mv c  c  n^',
    'j  j  j  j  j  j  e  q  o  o> c  c  c  c  n  n',
    'p  p  p  p  p  p^ e  q  q  q  q> e  n  n  n  r^',
    's  s> p  p  p  p  e  e  e  e  e  e  n  t  n  r',
    's  s  p  p  @1 u  u  u  u  u  u  n  n  tv n  r',
    'u  u  u  u  u  u  u  u  u  u  uv n  n  n  n  r',
  ],
  { revision: 1, curls: true, core: 'C', locks: { a: 'e', o: 'C', u: 'j', z: 'p' } },
);

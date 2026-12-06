import { levelFromMap } from './levelMap';

/** Level 453 — World 5, hard level: twins, portals, core, generated from tools/level-plan.json (seed 55203, attempt 9), score 76 (Very hard). */
export default levelFromMap(
  453,
  [
    'v^ A  A  A  A  v  v  H  H  H  H  H  H  E  E  E',
    'v  A  w< w  A  A  v  x  x> D  D  D  H  E  y^ E',
    'v  A  A  w  w  @0 v  x  z< z  .  D  H  E  y  E',
    'v  @1 A  A  A> v  v  x  z  z  D  D  H  E  y  y',
    'v  B< B  B  B  v  C^ F  F  F  D  D> H  Ev S  S',
    'v  v  v  v  v  v  C  C  C  Fv G< G  H  H  H> S',
    'e  e  I< I  I  J< J  J  J  K< K  G  L  L  L> S',
    'M^ e  N  N  I  N^ P  P  P  P  K  G  L  O  O> S',
    'M  e  N  I  I  N  Pv Q< Q  P  K  G  L  L  L  S',
    'e  e  N  N  N  N  c  P  Q  P  K  G  R  R  R> Sv',
    'e  b  b  b  b  T^ c  P  P  P  @0 G  R  h  h  h',
    'e  b  T  T  b  T  c  U  U  U> R  R  R  h  a^ h',
    'e  b  @2 T  bv T  c  U  d  d  d  d  d  h  a  h',
    'e  b  f  T  T  T  cv @1 d< d  d  d  d  h  a  h',
    'e  e> f  f  f> g  g  g> h  h  h  h  h  h  a  h',
    'g  g  g  g  g  g  n  i  i  i  u  u  u  u  u  hv',
    'g  n  n  n  n  n  n  iv r  i  u  i  i  i  u  u',
    'n  n  o  o  o  r  r  r  r  i  i  i  j< j  t  u',
    'n  k^ l  l  o  r  m  m  m  m  m  j  .  j  t  u',
    'n  k  k  lv o  r  m  p  @2 q  mv j  j  j  t  u',
    'nv o< o  o  o  r  m  p  p> q  q> s  s  s  t  u',
    'r< r  r  r  r  r  s< s  s  s  s  s  t< t  t  uv',
  ],
  { revision: 1, tier: 'hard', curls: true, core: 'K', twins: [['d', 'J'], ['e', 'v'], ['l', 'F'], ['C', 'P']] },
);

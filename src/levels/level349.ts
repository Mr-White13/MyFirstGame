import { levelFromMap } from './levelMap';

/** Level 349 — World 4, bombs and armour level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 36600, attempt 1), score 70 (Very hard). */
export default levelFromMap(
  349,
  [
    'h  e^ f  g  g  h  h  h  h  h> l  l  i^',
    'h  e  f  f  g  h  o  o  o  o  o  l  i',
    'h  e  e  f  g  h  o  j  j  j> l  l  i',
    'h  g^ f< f  g  h  o  j  k^ m  l  i  i',
    'h  g  g  g  g  h  o  j  k  m  l  l> m^',
    'h  h  h  h  h  h  o  k  k  m  m  m  m',
    'u  u  n^ o< o  o  o  k  p< p  p  p  q^',
    'r^ u  n  k  k  k  k  k  s< s  s  s  q',
    'r  u  n  k  A  A  A  t^ C  B  B> s  q',
    'u< u  n  k  A  v  A  t  C  B  D  q  q',
    'w  w  w> k  A  v  v> t  C  B  D  x^ y^',
    'w  z< z  k  A  A  A> t  C  B  D  x  y',
    'w  w  w  k  k  t  t  t  C  C> Dv x  x',
    'b  b  b  b  b  t  d  E^ H  H  H  H> x',
    'b  a  a  a  b  t  d  E  H  F  F  F> G^',
    'b  av b  a  b  t  d  E  H  c< c  c  G',
    'b  b  b  a  bv t  d  E  E  E  c  c  G',
    't  t  t  t  t  t  d  d  d  d  d> G  G',
  ],
  { revision: 1, curls: true, bombs: ['t', 'x', 'F'], armored: ['u', 'y'] },
);

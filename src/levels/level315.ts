import { levelFromMap } from './levelMap';

/** Level 315 — World 4, one-life Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 31500, attempt 28), score 76 (Very hard). */
export default levelFromMap(
  315,
  [
    'f  f  f  f  f  f> g  g  g  g  g> h  h  h  h> i^',
    'f  f  m  m  m  m  m  m  h  h  h  h  j  j> k^ i',
    'f  f  m  l< l  l  l  m  m  m> j  j  j  n^ k  i',
    'f  f  m  f  f  p  p  p  j  j  j  n  n  n  k  i',
    'f  f  f  f  f  p  o^ p  j  k  k  k  k  k  k  i',
    'f  f  f  f  f  o  o  p  p> k  q  q  q> i  i  i',
    'r^ o  o  o  o  o  k  k  k  k  q  s^ t< t  t  t',
    'r  y  y  y  y  y  y  y  q  q  q  s  u^ s  B  t',
    'r  v^ w  x  x  x  x> y  y  y  y> s  u  s  B  t',
    'r  v  w  x  C  z  z> A^ D  D  s  s  u  s  Bv t',
    'r  v  w  C< C  z  A  A  D  Dv s  u  u  s  t  t',
    'v  v  w  D  D  D  D  D  D  L  s  s  G^ s  t  E^',
    'v  w< w  D  H  H  H  O  O  L  F^ s  G  s  t  E',
    'v  v  H< H  H  I^ H  J  O  L  F  s  s  s  t  E',
    'I  I  I  I  I  I  H  J  O  L  F  E  E  E  t  E',
    'I  M  M  M  K^ Q  H  Jv O  Lv F  E  R  E  E  E',
    'I  Mv N^ M  K  Q  H  O< O  F  F  E  R  P^ a  a',
    'I  S  N  M  K  Q  H  H  H  H  H  E  R  P  a  a',
    'I  S  N  N  K  Q  Q  Q  Q  Q> H  E  Rv P  a  a',
    'I  S  S  S> K  e  e  e  e  e  e  E  E  P  a  a>',
    'K  K  K  K  K  d  d  d  b  b> e  e  e  P  P  P',
    'c  c  c  c  c  c  c> d  d  d  d  d> e  e  e  e>',
  ],
  { revision: 1, lives: 1, curls: true, core: 'v' },
);

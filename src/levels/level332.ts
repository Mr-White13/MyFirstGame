import { levelFromMap } from './levelMap';

/** Level 332 — World 4, locks and keys level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 34800, attempt 1), score 77 (Very hard). */
export default levelFromMap(
  332,
  [
    'r< r  r  r  r  r  A  A  A  A  A  A  s  s  s  s>',
    't  t  t  t> u^ r  A  A  A  A  A  A  v  v  v> w^',
    't  x^ y^ z^ u  r  A  A  A  A  A  A> v  B  B> w',
    't  x  y  z  u  r  A  C< C  C  C  C  v  B  v  w',
    't  x  y  z  u  r  A  F  F  D  D> C  v  B  v  w',
    'E^ x  x  z  u  r  r  u  F  D  F^ C  v  v  v  w',
    'E  G< G  H^ u  u  u  u  F  D  F  w  w  w  w  w',
    'E  H  G  H  I  I> L  L  F  F  F  w  P  M  M  e',
    'E  H  G  H  I  J^ I  L  w  w  w  w  P  M  K^ e',
    'E  H  H  H  I  J  I  L  w  L^ P  P  P  Mv K  e',
    'E  E  E  E  I  I  I  L  L  L  P  P  P  P  P  e',
    'O  N^ O^ E  h  P  P  P  P  P  P  P  P  P  P  e',
    'O  N  O  E  h  Pv Q< Q  Q  Q  e  e  e  e  e  e',
    'O  N  O  E  h  c  i  i  a^ Q  e  b  b  b  b  b>',
    'O  N  O  E  h  c  c  i  a  Q  e  b  e  e  e  e',
    'O  O  O  E  h  m  cv i  a  Q  e  e  e  d< d  ev',
    'f^ g< g  h< h  m  n  iv n  n  p  p  p  k  d  q',
    'f  f  g  j^ m  m  n  n  n  n  p  k^ p  k  d  q',
    'l^ f  g  j  mv n< n  n  n  n  p  k  p  k  d  q',
    'l  f  g  j  o< o  j  j  j  j  p  k  k  k  d  q',
    'l  f  g  j  j  j  j  g  g  g  p  p  p  p> d  q',
    'f  f  g  g  g  g  g  g  q< q  q  q  q  q  q  q',
  ],
  { revision: 1, curls: true, locks: { D: 'n', F: 'P', N: 'm', b: 'p' } },
);

import { levelFromMap } from './levelMap';

/** Level 377 — World 4, locks and keys level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 35401, attempt 6), score 79 (Very hard). */
export default levelFromMap(
  377,
  [
    'y  x< x  x  y  y  y  y  y  y> z  z  z  z  z  z>',
    'y  A< A  x  y  B  B  B> C^ D  D  D  D  D  D> E^',
    'y  F^ A  x  y  B  K  G^ C  C  H< H  H  H  I^ E',
    'y  F  A  x  y  B  K  G  J^ C  C  C  N  H  I  E',
    'y  F  F  x  y  K^ K  G  J  J  J  C  N  H  I  E',
    'y  y  y  y  y  K  K  G  G  G  J  C  N  H  I  E',
    'R  R  L  L  L  L> M  M  M  M> J  C  N  H  I  N^',
    'R  L  L  O  O> M  M  P  P> Q^ J  C  N  H  H  N',
    'R  R> S^ O  T^ U  U> T  T  Q  J  C  N  N  N  N',
    'W  V^ S  O  T  T  T  T  a  Q  J  J  J  J  J  J',
    'Wv V  S  O  O  O  a< a  a  Q  b< b  b  b  b  J',
    'V  V  S  S  i  i  i  i  c  c  c> d^ i  e^ b  J',
    'V  f< f  S  i  g< g  i  c  d  d  d  i  e  b  J',
    'S  S  f  S  i  i  g  i  i  i  i  i  i  e  b  J',
    'S  f  f  S  v  i  g  g  g  h< h  h  h  e  b  J',
    'S  S  S  S  v  iv s  s  j^ k< k  k  l^ e  e  e',
    't  t  t  t  v  v  m^ s  j  n< n  k  l  n  u  e',
    't  o< o  t  p^ v  m  s  j  q^ n  k  l  n  u  r^',
    't  t  o  t  p  v  m  s  j  q  n  l  l  n  u  r',
    'o  o  o  t  p  v  m  sv j  q  n  n  n  n  u  r',
    't< t  t  t  p  v  j  j  j  q  q  q  u< u  u  r',
    'p  p  p  p  p  v  v  v  v  v  v> w  w  w  w  w>',
  ],
  { revision: 1, curls: true, locks: { i: 'V', t: 'g', w: 'f' } },
);

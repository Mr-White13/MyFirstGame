import { levelFromMap } from './levelMap';

/** Level 318 — World 4, walls and mirrors level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 32815, attempt 9), score 77 (Very hard). */
export default levelFromMap(
  318,
  [
    'z< z  z  z  z  z  A< A  z  z  z  B< B  B  B  B',
    'C  C  C  C  C> z  z  z  z  F  F  F  /  D  D> B',
    'C  E< E  E  E  E  E  D  D  D  #  Fv D  D  T  B',
    'Q  Q  \\  G< G  G  E  \\  H^ D  D  D  D  H  T  B',
    'Q  K  I  I> J  J  J  J> H  H  H  H  H  H  T  B',
    'Q  Kv I  L  L  L  L> M^ N  N> P  P  P  P  T  B',
    'Q  I  I  L  V  V  M  M  N  O  O  O  O> P  T  P^',
    'Q  Q> L  L  n  V  b  b  N  W  R  R> S^ P  Tv P',
    'n  n  n  n  n  V  b  /  N  W  S  S  S  P  P  P',
    'n  f  U< U  U  Vv b  c  W^ W  X  X  X  X  X> Y^',
    'n  f  g  a^ U  a  bv cv W  W  X  d  d> i  Y  Y',
    'n  f  g  a  a  a  e< e  e  e  #  d  i  i  Y  j',
    'n  fv g  g  g  g  g  g> l  l  l  d  i  /  Y  j',
    'n  n  n  n  n  h< h  h  l  r  l  l  iv l  Y  jv',
    'k  k  k  k> n  h  h  h  lv r  r  l  l  l  Y  Y',
    'n  n  n  n  n  o  o  o  o  #  r  m  m  m  m> Y',
    'nv \\  v  v  o  o  t  t  t  t  r  m  u  u  u  Y',
    'v  v  v  /  ov /  t  p  p> t  r  m  u  s  u  Y',
    'v  q  q> w  w  w  m  m  m  t  rv m  u  sv u  Y',
    'v  q  w  w  q  w  m  y  m  t  t> m  u  u> \\  Y',
    'v  q  q  q  q  w  m  y  m  m  m  m  y  y  y  y',
    'vv w< w  w  w  w  m  y  y  y  y  y  y  x< x  yv',
  ],
  { revision: 1, curls: true },
);

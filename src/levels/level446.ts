import { levelFromMap } from './levelMap';

/** Level 446 — World 5, normal level: twins, core, armor, generated from tools/level-plan.json (seed 54500, attempt 3), score 78 (Very hard). */
export default levelFromMap(
  446,
  [
    'z< z  z  z  z  z  P  A< A  B< B  B  C< C  C  C',
    'D  D  D  F  D^ z  P  Q  A  A  A  B  B  B  B  E^',
    'D  F< F  F  D  G^ P  Q  H^ I  I  I> E  E  E  E',
    'D  D  D  D  D  G  P  Q  H  I  E  E  E  S  S  J^',
    'G  G  G  G  G  G  P  Q  H  H  H  H  K^ S  L^ J',
    'G  M^ M  M  P  P  P  Q  N  N> O^ H  K  S  L  J',
    'G  M  M  P< P  O  O  Qv N  N  O  H  K  S  L  J',
    'G  R  R  R  R  R> O  O  O  O  O  H  K  S  S> J',
    'G  R  T^ U< U  U  U  U  i  H  H  H  J  J  J  J',
    'G  G  T  T  T  T  V^ U  i  H  W< W  W  b  b  X^',
    'l  l  l  l  l  Y^ V  U  i  H  a< a  W  X  bv X',
    'c  c  c  c> l  Y  V  V  i  H  d^ a  W  X  X  X',
    'e^ g  g  h  l  Y  Y  V  i  H  d  a  W  W  f< f',
    'e  gv g  h  l  h^ Y  Y  iv j^ d  a  a  k  k> f',
    'e  e  g  h  lv h  n  n  n  j  d  m< m  k  f  f',
    'n  n  n  h  h  h  n  o  nv j  d  d  m  k  f  k',
    'v  v  n  n  n  n  n  ov w  j  y  y  y  k  f  k',
    'v  q  q  q  q  q  w  w  w  j  y  p^ y  k  k  k',
    'v  q  t  t  t  q  w  j  j  j  y  p  p  p  p  p',
    'v  qv t  s  t  q  w  x  x  x  y  r  r  r  r> p',
    'v  s< s  s  tv q  w  x  u< u  y  p  p  p  p  p',
    'vv w< w  w  w  w  w  x  x  x> y  y  y  y  y  y>',
  ],
  { revision: 1, curls: true, core: 'i', armored: ['D', 'L', 'S'], twins: [['j', 'y'], ['q', 'Y'], ['t', 'V'], ['v', 'U']] },
);

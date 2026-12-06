import { levelFromMap } from './levelMap';

/** Level 444 — World 5, hard level: twins, locks, bombs, generated from tools/level-plan.json (seed 54339, attempt 5), score 77 (Very hard). */
export default levelFromMap(
  444,
  [
    'x^ F  y< y  y  y  y  y  z  z  z> H  H  H  H  H',
    'x  F  A^ C  C  C  C  y  z  H  H  H  D  D  D  H',
    'x  F  A  B< B  B  Cv y  z  z  z  D^ E  E> D  H',
    'x  Fv A  A  A  B  B  B  G< G  z  D  D  D  D  Hv',
    'x  I< I  I  I  I  I  B  I  G  z  g  g  Q  Q  Q',
    'J^ L  L  L  L  G  I  I  I  G  z  g  g  Q  K  K>',
    'J  N  N  N  Lv G  G  G  G  G  z  g  g  Q  K  K',
    'J  N  W  N  N  N  N  N  N  z  z  g  g  Q  K  K',
    'J  W  W  M^ P  P  P  P  Nv z  O^ g  g  Q  K  K',
    'J  W  M  M  S  S  S  Pv e  z  O  g  g  Qv K  K',
    'J  W  M  M  S  U  S  a  e  z  O  g  g  g  g  g',
    'R^ W  M  M  S  U  Sv a  e  z  O  T  T  T  T> g',
    'R  W  S  S  S  U  U> a  e  z  z  V  V  V  V> g',
    'R  Wv i  a< a  a  a  a  e  f  f  V  b^ c  c> g',
    'R  R  i  i  i  i  d< d  ev f  V  V  b  c  v  g',
    'u  u  u  u  j  i  k  d  d  f  f> b  b  c  v  gv',
    'u  h< h  u  j  iv k  k  d  d  d  b  c  c  v  o',
    'p  p  h  u  j  j> s  k  m  b  b  b  c  l  v  o',
    'p  h  h  u  u  u  s  k  m  b  n  k^ c  lv v  o',
    'p  q  q  q  q  u  s  k  mv n< n  k  c  v  v  ov',
    'pv qv r  r> q  u  sv k  k  k  k  k  c  v  w  w',
    't  t  t  t  t> u  u  u> c  c  c  c  c  v  v> wv',
  ],
  { revision: 1, tier: 'hard', curls: true, bombs: ['e', 'm', 'r'], twins: [['a', 'z'], ['f', 'L'], ['n', 'p'], ['F', 'O']], locks: { h: 'd', q: 'e', I: 'S', W: 'N' } },
);

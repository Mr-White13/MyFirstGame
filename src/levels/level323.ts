import { levelFromMap } from './levelMap';

/** Level 323 — World 4, Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 31201, attempt 22), score 78 (Very hard). */
export default levelFromMap(
  323,
  [
    'r< r  r  r  r  D  D  D  D  D  s  s  s  s  s  s>',
    't^ u< u  u  u  D  v< v  v  D  s  w  w  w> x  x>',
    't  y^ C  C  u  D  z^ A^ v  D  s  x  x  x  x  B^',
    't  y  Cv u  u  D  z  A  v  D  s  x  s  B  B  B',
    't  y  D< D  D  D  z  v  v  D  s  s  s  B  E< E',
    't  y  y  y  F< F  z  v  G< G  G  G  G  B  B  E',
    't  F  F  F  F  F  z  z  z  z  H^ z  G  I^ B  E',
    'J  J  J  J> K  K  K  K> L^ z  H  z  G  I  I  E',
    'M  M^ N< N  N  N  N  O^ L  z  H  z  E  E  E  E',
    'M  M  P< P  P  P  N  O  L  z  H  z  E  W  W  W',
    'M  M  U  U  U  P  N  O  L  z  H  z  Q^ W  R< R',
    'M  M  S  S> U  O  O  O  L  z  z  z  Q  W  b  b',
    'T^ U< U  U  U  O  V< V  L  L  L  L  Q  W  W> b',
    'T  T  T  T  T  O  O  V  a< a  a  L  Q  Q  b< b',
    'd  d  d  d  h^ O  O  V  V  V  V  L  g  g  g  c^',
    'dv o  h  h  h  O  l  l  l  e^ V  L  g  f^ gv c',
    'o  o  h  h  h  O  l  k  l  e  V  L  g  f  j  c',
    'o  n  o  o  o  O  l  k  l  e  V  L  f  f  j  c',
    'o  n  o  i^ o  O  l  k  l  e  V  j< j  j  j  c',
    'o  n  o  i  o  O  l  kv l  e  V  V  m< m  m  m',
    'o  nv o  i  o  o> l  l> e  e  p^ V  V  V  V  V',
    'o  o  o  i  i  i  i  i  e  p  p  q< q  q  q  q',
  ],
  { revision: 1, curls: true, core: 'e' },
);

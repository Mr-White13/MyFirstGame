import { levelFromMap } from './levelMap';

/** Level 424 — World 5, hard level: twins, portals, bombs, generated from tools/level-plan.json (seed 52307, attempt 0), score 77 (Very hard). */
export default levelFromMap(
  424,
  [
    'y^ C  C  C  C  z  z  z  z  z  z> A  A  A  A> B^',
    'y  Cv D< D  C  z  L  L  L  L  L  A  A  A  A  B',
    'y  E< E  D  C  z  L  I  I  I  F< F  G  G> A  B',
    'y  H< H  H  H  z  L  Iv F  I  I  F  G  J^ A  B',
    'y  K< K  M  H  z  Lv @0 F  F  F  F  G  J  A  B',
    'y  @1 K  M  H  z  z  G  G  G  G  G  G  @2 A  B',
    'y  y  M< M  G  G  G  G  N  N> O  O  O  O> A  A',
    'P  G  G  G  G  P^ R  R  N  T  T  T  f  f  f  f',
    'P  P  P  P  P  P  S  R  N  T  f  T  f  c  @1 f',
    'Q^ R< R  S< S  S  S  R  N  Tv f  f  f  c  W  f',
    'Q  U^ R  R  R  R  R  R  V  V  V> l  l  c  Wv f',
    'Q  U  X^ a  a  a  a> @2 V  g  g  b^ l  c  c> f',
    'Q  U  X  a  d< d  d  e^ V  j  g  b  l  l  q  fv',
    'Q  U  X  X  U  U  d  e  V  j  gv b  i  l  q  q',
    'h^ U  U  U  U  d  d  e  V  j  i< i  i  l  l  q',
    'h  j< j  j  j  j  j  j  j  j  s  s  w  u  l  q',
    'h  r  r  r  r  r  r  k^ @0 v  v  s  w  u  lv q',
    'h  h  m^ n^ n  n  r  k  v  v  s  s  w  u  u  q',
    'o^ h  m  n  n  p^ r  k  v  t  s  .  w  w  u  qv',
    'o  h  m  p  p  p  r  r> v  t  s  s> t^ w  u  x',
    'o  h  m  m  m  m  m  v  v  t  t  t  t  w  uv x',
    'h  h  v< v  v  v  v  v  w< w  w  w  w  w  x< x',
  ],
  { revision: 1, tier: 'hard', curls: true, bombs: ['c', 't', 'D'], twins: [['b', 'N'], ['j', 'C'], ['k', 'X'], ['M', 'V']] },
);

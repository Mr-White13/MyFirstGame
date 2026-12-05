import { levelFromMap } from './levelMap';

/** Level 378 — World 4, bombs and armour level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 37401, attempt 2), score 77 (Very hard). */
export default levelFromMap(
  378,
  [
    'z  z  z  z  z  z  z> A^ K  K  I  I  I  I  E  B^',
    'C  C> A  A  A  A  A  A  D^ K  I  E^ F  F> E  B',
    'C  G^ H  H> M  M  M  M  D  K  Iv E  E  E  E  B',
    'C  G  H  L  L  L  L  M  D  K  J  J  J  J  J> B',
    'C  G  H  L  D  D  L  M  D  K  K  K  K  K  K> B',
    'C  G  H  H  R  D  Lv Mv D  g  g  B  B  B  B  B',
    'C  C  C  H  R  D  D  D  D  g  B  B  N  N  N> O^',
    'P^ H  C  H  R  R  Q  Q> R^ g  g  S^ N  U  U  O',
    'P  H  H  H  P  R  R  R  R  T^ g  S  N  Uv O  O',
    'P  P  P  P  P  X  X  Y  T  T  g  S  N  N  N  V^',
    'P  P  P  P  P  X  Y  Y  T  W  g  S  S  S  N  V',
    'P  P  P  P  P  X  Y  d  d  Wv g  w  w  p  N  V',
    'e  e  e  e  X< X  Y  Y> d  g  g  w  a^ p  N  V',
    'e  b^ c  c  c  c> f  f  dv g  k  w  a  p  N  V',
    'ev b  b  b  b  b  b  f  f> gv k  w  a  p  N  V',
    'r  r  r  r  r  j  h< h  h  h  k  w  a  p  N  V',
    'r  x  q  q  r  j  o  o  k  k  k  w  w  p  p  V',
    'r  x  q  i^ r  j  j> o  kv l  l  l> w  w  p  m^',
    'r  x  q  i  r  s  o  o  t  l  v  v  n^ w  p  m',
    'r  x  q  i  r  s  ov t  t  l  l  v  n  w  pv m',
    'r  x  qv i  rv s  s> tv u  u  u> v  v> w  w> m',
    'r  x  x> u  u  u  u  u  u  y  y  y  y  y> m  m',
  ],
  { revision: 1, curls: true, bombs: ['e', 'g', 'n', 'U'], armored: ['j', 't', 'u'] },
);

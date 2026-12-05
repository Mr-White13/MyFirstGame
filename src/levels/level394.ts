import { levelFromMap } from './levelMap';

/** Level 394 — World 4, bombs and armour level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 37800, attempt 12), score 73 (Very hard). */
export default levelFromMap(
  394,
  [
    'J  G  G  G  w  w> x  x  x  x> y  y  y  y  y> z^',
    'J  G  A^ G  w  y  B  B> C^ D^ y  F  F  F  E^ z',
    'J  A  A  G  w  y  B  C  C  D  y  F  E  E  E  z',
    'J  A  G  G  w  y  B  C  D  D  y  F  E  E  E  z',
    'J  A  G  w  w  y  y  y  y  y  y  F  F  F  F> z',
    'J  G< G  H< H  H  H  H  H  I  I  I  I> z  z  z',
    'Jv c  T  T  T  T  T  T  H  I  K  K  K  K  K> L^',
    'c  c  T  p  p  p  f  T  H  M^ K  M  N^ R  O^ L',
    'c  T  T  p  P^ p  f  T  H  M  M  M  N  R  O  L',
    'c  Q< Q  p  P  p  f  T  H  H  H  H  N  Rv O  L',
    'c  S^ Q  p  p  f  f  T  T  T> U^ H  N  O  O  L',
    'c  S  Q  V^ p  f  U  U  U  U  U  H  O  O  L  L',
    'c  S  Q  V  p  f  U  q  H  H  H  H  a^ b  L  b^',
    'cv S  Q  Q  p  f  U  q  a  a  a  a  a  b  b  b',
    'p  p  p  p  p  f  U  q  a  d^ e  e  e> d  d  d',
    'p  f< f  f  f  f  U  q  g^ d  d  d  d  d  h^ d',
    'p  i  i  i> j^ r  U  q  g  g  k  k  k  k> h  h',
    'p  i  l< l  j  r  q  q  m^ g  k  n< n  n  o^ h',
    'pv i  i  l  j  r  qv m  m  g  k  s  s  s  o  h',
    'u  u  u  l  j  r  r> m  m  g  k  sv o  s  o  h',
    'u  t^ u  l  l  l  m  m  m  g  k  v  o  o  o  h',
    'uv t  u  u  u  u  m  m  m  k  k  v  v  v  v> h',
  ],
  { revision: 1, curls: true, bombs: ['k', 'o', 'S', 'U'], armored: ['G', 'I', 'J'] },
);

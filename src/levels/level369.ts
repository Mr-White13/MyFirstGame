import { levelFromMap } from './levelMap';

/** Level 369 — World 4, bombs and armour level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 37200, attempt 27), score 74 (Very hard). */
export default levelFromMap(
  369,
  [
    't< t  t  t  t  t  t  t  t  v  v  v  v  v  v  v',
    'u^ v^ w< w  v  v  v  v  v  v  x< x  x  x  y< y',
    'u  v  v  v  v  z  z  z  z> A  A  A  A  x  A^ y',
    'u  u  B< B  A  A  A  A  A  A  J  J  A  A  A  y',
    'C^ u  D^ B  E^ F^ G^ F  F  F  F  J  H< H  H  H',
    'C  u  D  B  E  F  G  G  G  G  F  J  J  a  a  a',
    'C  I^ D  B  E  F  F  F  F  F  F  K  Jv a  L  L',
    'C  I  D  B  E  E  E  O  O  O  O  K  K> a  L  L',
    'C  I  D  B  B  B  E  O  M  a  a  a  a  a  L  L>',
    'C  I  D  D  D  B  E  O  Mv a  S  N< N  N  N  N',
    'C  C  c  c  D  B  E  O  O> a  S  S  S  S  S  S',
    'P^ C  c  Q^ D  B  E  a  a  a  R  R  R  R  R> Sv',
    'P  C  c  Q  D  B  B  a  f  f  d  d  d  d  b  g',
    'P  c  c  Q  a< a  a  a  q  f  d  d  d  b^ b  g',
    'P  cv .  Q  Q  q  q  q  q  f  dv d  d  b  b  g',
    'P  P  P  P  Q  q  e^ f< f  f  g< g  g  g  g  g',
    'q  q  q  q  q  q  e  e  e  e  e  e  p  p  p  p',
    'q  h< h  h  h  h  h  i^ l  l  l  l  p  m  m  p',
    'q  j< j  j  j  j  h  i  l  i  i  l  p  k^ m  p',
    'q  n  n  n  n  n  h  i  l  l  i  lv p  k  mv p',
    'q  nv o  o  o> r  h  i  i  i  i  h  pv k  s  p',
    'qv r< r  r  r  r  h  h  h  h  h  h  s< s  s  p',
  ],
  { revision: 1, curls: true, bombs: ['f', 'i', 'z', 'F'], armored: ['a', 'c', 'n'] },
);

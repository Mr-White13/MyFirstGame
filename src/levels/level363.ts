import { levelFromMap } from './levelMap';

/** Level 363 — World 4, bombs and armour level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 37100, attempt 3), score 75 (Very hard). */
export default levelFromMap(
  363,
  [
    'w^ x^ y< y  G  G  G  z  z  z  z> H  H  H  H  H',
    'w  x  A^ y  G  B< B  z  H  H  H  H  C  C  C> D^',
    'w  x  A  y  G  E^ B  z  H  F  C  C  C  D  D  D',
    'w  x  A  y  G  E  B  z  H  F  C  F^ D  D  T  T',
    'w  x  A  A  G  B  B  H  H  F  F  F  D  I  I  T',
    'w  w  G< G  G  H< H  H  I< I  I  I  I  I  I  T',
    'J  w  J  J  J  J  J  J> K^ O  O  O  L^ V  I  T',
    'J  J  J  M< M  M  M  M  K  O  P  P  L  V  I  T',
    'a  a  a  a  a  N^ S  M  K  O  P  P  L  V  T  T',
    'a  R  R  R  a  N  S  M  K  O  O> Pv L  V  T  Q^',
    'a  R  c  Rv a  N  S  S> K  K  K  L  L  V  Tv Q',
    'a  R  c  c  a  N  N  N  N  N  K  U  U> Vv f  Q',
    'a  R  R  c  a  a  a  a  a> N  K  U  b  b> f  Q',
    'a  a  a  cv d  d  d  N  N  N  K  U  b  i  f  Q',
    'n  n  n  n  n  n  d  d> e^ t  K  U  b  i  fv Q',
    'n  l  l  l  e  e  e  e  e  t  g^ U  h^ i  m  Q',
    'n  l  o  l  e  t  t  t  t  t  g  U  h  iv m  m',
    'n  o  o  l  e  t  j^ p  p  k^ g  h  h  s  s  m',
    'n  o  l< l  e  t  j  p  k  k  g  q  q  q  s  mv',
    'nv o  o  o> e  t  j  p  p> j  q  q  r  qv s  v',
    'e  e  e  e  e  t  j  j  j  j  q  u  r  r> sv v',
    't< t  t  t  t  t  u< u  u  u  u  u  v< v  v  v',
  ],
  { revision: 1, curls: true, bombs: ['e', 'h', 'k', 'M'], armored: ['q', 'y', 'K'] },
);

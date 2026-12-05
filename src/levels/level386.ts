import { levelFromMap } from './levelMap';

/** Level 386 — World 4, locks and keys level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 35700, attempt 8), score 77 (Very hard). */
export default levelFromMap(
  386,
  [
    'k  k  k  k  k  a  a> b  b> c  c> d  d  d  d  d>',
    'k  o  j  j> k  k  k  b  c  c  f^ e  e> f  h  h',
    'k  o  j  g^ g  l^ k  b  b  h^ f  f  f  f  h  i^',
    'k  o  j  g  g  l  k  l  b  h  h  h  h  h  h  i',
    'k  o  o  o  o  l  l  l  b  i  i  q  q  q  q  i',
    'k  k  k  k> o  b  b  b  b  m^ i  n  n  n> q  i',
    'o< o  o  o  o  b  p< p  p  m  i  q< q  q  q  i',
    'r  r  r  r> D  D  D  D  p  m  i  i  i  i  i  i',
    'r  s  s> t  t  t  t> D  D  m  m  m  m  m  m  u^',
    's  s  v< v  v  v  v  C^ D  A  A  A  A  w^ m  u',
    's  x^ O  v  v  H< H  C  D  A  w  w  w  w  y^ u',
    's  x  O  v  v  z^ H  C  D  A  A> y  y  y  y  u',
    's  x  O  O  O  z  H  C  D  B  B  B  B> M^ u  u',
    's  x  x  x  O  H  H  C  Dv E  E  E  E> M  u  F^',
    's  s  G< G  O  H  Y  Y  Y  I  I> Z  Z  M  u  F',
    'T  Q  K^ G  O  J< J  J  Y  I  I  V^ Z  M  u  u',
    'T  Q  K  G  O  L  L> J  Y  Y  Y  V  Z  M  N^ u',
    'T  Q  G  G  O  O  O  O  O> P^ Y  V  Z  N  N  u',
    'T  Qv X^ R  P  P  P  P  P  P  Y  V  Z  N  S  u',
    'T  T  X  Rv P  U^ Y  Y  Y  Y  Y  V  Z  N  Sv u',
    'W  Tv X  X  P  U  Y  V  V  V  V  V  Z  N  N  u',
    'W  W  W> X  P  P  Y  Y  Y  Y  Y  Y> Z  Z  Z  Z>',
  ],
  { revision: 1, curls: true, locks: { j: 'D', k: 'v', l: 's' } },
);

import { levelFromMap } from './levelMap';

/** Level 368 — World 4, locks and keys level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 35200, attempt 5), score 77 (Very hard). */
export default levelFromMap(
  368,
  [
    'x< x  x  x  x  x  y< y  y  y  y  y  F  F  F  H',
    'z< z  z  z  z  z  A^ B  B  B  B  B> F  G  G  H',
    'D  D  D  C^ D^ z  A  E< E  E  E  F< F  Gv H< H',
    'D  C  C  C  D  z  A  A  A  A  E  E  E  E  E  E',
    'D  C  D  D  D  z  z  I< I  I  I  I  I  K  K  K',
    'D  D  D  J^ R  R  R  R  R  R  M  Q  I  Kv L^ K',
    'J  J  J  J  R  P  P  P  P  R  M  Q  I  I  L  L',
    'J  b  U  U  U  U  T  T  P  R  Mv Q  N^ j  j  j',
    'J  b  U  N  O  U  O^ T  Pv R  Q< Q  N  j  j  j',
    'J  b  U  N  O  O  O  T  T  R  R  R> N  S  S> j',
    'J  b  U  N  N  N  N  N  T  T> N  N  N  j  j  j',
    'J  b  U  U> c  V  V> N  N  N  N  W  W> j  j  j',
    'a^ b  b  b> c  c  c  c  c  c  c> W  d^ j  e^ h',
    'a  a  f  f  f  f> g  g  g  g> W  W  d  j  e  hv',
    'i  a  f  l  p  p  g  m  m  m  m  m  d  j  e  e',
    'iv a  f  l  p  g  g  m  w  w  w  w  d  j  j  j>',
    'a  a  f  l  p  g  s  m  v  w  w  w  d  d  d  d',
    'a  k^ f  lv p  g  s  mv v  w  t  n  n> r  r  d',
    'a  k  f  f  p  o^ s  s  v  w  t  n  q  q  r  d',
    'a  k  p< p  p  o  k  s  v  w  t  n  n  qv rv d',
    'a  k  o  o  o  o  k  sv v  w  tv u  u  u  u> d',
    'a  k  k  k  k  k  k  v< v  w  w  w  w  w  w> d',
  ],
  { revision: 1, curls: true, locks: { J: 'f', R: 'k', T: 'g', a: 'U' } },
);

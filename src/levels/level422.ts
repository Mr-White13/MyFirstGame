import { levelFromMap } from './levelMap';

/** Level 422 — World 5, normal level: twins, locks, generated from tools/level-plan.json (seed 52125, attempt 17), score 76 (Very hard). */
export default levelFromMap(
  422,
  [
    'T  v< v  v  v  v  v  w< w  w  w  w  w  x< x  y^',
    'T  T  T  T  z^ A^ v  B^ C< C  C  C  w  D^ x  y',
    'E  E  E> T  z  A  v  B  F  F> B  C  w  D  x  y',
    'E  G< G  T  z  A  v  B  F  B  B  C  w  D  H^ y',
    'E  E  G  T  z  A  v  B  B  B  C  C  w  D  H  I^',
    'G  G  G  T  J^ K^ v  K  R  R  R  R  w  H  H  I',
    'G  Q  T  T  J  K  K  K  R  b  b  b  b  b  b  I',
    'G  Q  T  L^ J  R  R  R  R  M^ n  n  n  n  b  I',
    'G  Q  T  L  J  R  N^ O< O  M  n  P< P  n  b  I',
    'G  Qv T  L  J  Rv N  S  O  M  M  M  P  n  b  I',
    'G  G  T  L  L  S< S  S  O  O  O  M  P  n  b  b',
    'c  G  Tv r  L  i  i  i  i  i  i  M  P  n  n  b',
    'c  G  r  r  L  i  U  U  U  U> i  M  a  a> n  b',
    'c  G  r  h  L  i  U  i  i  i  i  M  a  e  n  bv',
    'cv G  r  h  L  i  d^ i  e  e  e  e  e  e  n  n',
    'G  G  r  h  L  i  d  i  ev j  j  j  j  f  f> n',
    'g  g> r  h  h> iv d  i  d  j  j  j  j  u  u  n',
    'g  g  r  r  r  r  d  i  d  j  j  m  m  q  u  n',
    'o  o  o  o  o  r  d  d  d  j  jv s  m  q  u  n',
    'o  k  k  k> o  r  l  l  l  l  l> s  mv q  u  nv',
    'ov k  o  o  o  r  p< p  p  p  p  s  t  qv u  u',
    'r< r  r  r  r  r  s< s  s  s  s  s  t  t  t> uv',
  ],
  { revision: 1, curls: true, twins: [['a', 'U'], ['e', 'p'], ['J', 'O'], ['L', 'S']], locks: { i: 'G', j: 'd', I: 'M', K: 'R' } },
);

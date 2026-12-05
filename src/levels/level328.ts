import { levelFromMap } from './levelMap';

/** Level 328 — World 4, locks and keys level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 34205, attempt 13), score 73 (Very hard). */
export default levelFromMap(
  328,
  [
    'e^ f^ g< g  k  g  g  g  h< h  h  h  h',
    'e  f  f  g  k  g  i< i  i  i  p  p  h',
    'e  e  f  g  k  g  x  x  x  i  j^ p  h',
    'n  e  f  g  kv g  x  l  l> i  j  p  h',
    'n  e  f  g  g  g  x  m< m  i  p  p  h',
    'nv e  f  t  t  t  x  o  m  o^ p  h  h',
    'e  e  w  w  w  t  x  o  o  o  p  h  p^',
    'e  q^ w  A  t  t  x  x  x  x  p  p  p',
    'e  q  w  A  t  u  u  u  r^ x  s< s  s',
    'e  q  w  A  t  u  r  u  r  x  y  v  s',
    'e  q  w  A  tv uv r  r  r  x  y  vv s',
    'e  e  wv A  x< x  x  x  x  x  y  y> z^',
    'd  d  d  A  A  A  A  z  z  z  z  z  z',
    'd  A^ d  d  d  d  A  z  D  D  D  D  c',
    'd  A  A  A  A  A  A  z  D  B< B  B  c',
    'd  C< C  C  C  C  C  z  D  D  D  D> c',
    'd  a^ b< b  b  b  C  z  z  z  z  c< c',
    'dv a  a  a  a  b  C  C  C  C  C  C  C',
  ],
  { revision: 1, locks: { m: 'o', n: 'p', u: 'r' } },
);

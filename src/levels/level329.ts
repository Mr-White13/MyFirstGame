import { levelFromMap } from './levelMap';

/** Level 329 — World 4, locks and keys level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 34300, attempt 6), score 73 (Very hard). */
export default levelFromMap(
  329,
  [
    'n  n  f< f  f  k  k  k  r  g^ h< h  g',
    'n  i^ j  j> f  k  p  kv r  g  m  h  g',
    'n  i  i  f  f  k  p  p  r  g  m  h  g',
    'n  l^ i  o  o  k  k  p  r  g  mv h  g',
    'nv l  i  o  o  o  o> pv r  g  h  h  g',
    'y  l  i  o  z  z  r  r  r  g  g  g  g',
    'y  l  i  o  w  z  r  q  q  q  q  q  q>',
    'y  i  i  o  w  z  rv q  s  s> t  t> u^',
    'y  i  x  x  w  z  z  q  s  v  t  v^ u',
    'y  i  x  w^ w  x^ z  q  s  v  v  v  u',
    'y  i  x  w  w  x  z  q  s  s  q  u  u',
    'yv i  x  x  x  x  z  q  q  q  q  d  d',
    'e  e  e  e  e  e  z  z  z> B  B  B  d',
    'e  A< A  a  a  e  c  c  c  B  E  Bv d',
    'e  C^ A  a  A  e  D< D  c  E< E  b  d',
    'e  C  A  av A  e  e  D  c  b< b  b  d',
    'e  C  A  A  A  e  e  D  c  c  c  c> dv',
    'ev C  C  C  C  C  C  D  D  D  D  D  D',
  ],
  { revision: 1, curls: true, locks: { f: 'r', q: 'z', u: 'x' } },
);

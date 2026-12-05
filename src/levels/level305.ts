import { levelFromMap } from './levelMap';

/** Level 305 — World 4, one-life Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 30500, attempt 2), score 69 (Hard). */
export default levelFromMap(
  305,
  [
    'q  q  q  q  q  q  h  g< g  h  h  h> i^',
    'q  j^ k< k  k  q  h  h  h  h  l  l> i',
    'q  j  j  m^ k  q  q  l  l  l  l  n^ i',
    'q  c  j  m  k  k  q  l  o  o  o> n  i',
    'q  c  j  m  m  k  q  l  o  p^ n  n  i',
    'qv c  j  r^ m  s^ q  l  p  p  n  i  i',
    'c  c  j  r  m  s  q  l  p  t^ u^ z  z',
    'c  j  j  r  m  s  s  l  l  t  u  y  z',
    'c  j  v^ r  x  x  x  x  l  t  u  y  z',
    'c  j  v  r  w  w  w> xv l  t  u  yv z',
    'c  j  j  r  r  r  r  r  l  t  z< z  z',
    'c  c  c  c  c  B  B  r  l  t  t  t  t',
    'e  e  e  e  c  B  B  r  t  t  t  t  t',
    'e  A  A> e  c  Bv C  C  C  C  C> t  t',
    'e  A  D^ e  c  E  E> f  f  f  f  f  F^',
    'e  A  D  e  c  E  a< a  b< b  b  f  F',
    'e  A  D  e  cv E  d  a  d  d> b  f  F',
    'ev D  D  e  e  E  d  d  d  b  b  f  f>',
  ],
  { revision: 1, lives: 1, curls: true, core: 'z' },
);

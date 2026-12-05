import { levelFromMap } from './levelMap';

/** Level 306 — World 4, Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 30600, attempt 7), score 74 (Very hard). */
export default levelFromMap(
  306,
  [
    'h^ i  i  i  i  i  i> j  j  j  j  j  j>',
    'h  i  q  q  q  q  j  j  k< k  k  k  k',
    'h  i  q  l  l> q  j  m  m  m  m> n^ k',
    'h  i  q  l  o^ q  j  t  t  t  t  n  n',
    'i  i  q  l  o  q  j  t  p< p  p  p  n',
    'i  q< q  l  l  q  q  t  r^ s  s^ w  n',
    'i  i  t< t  t  t  t  t  r  s  s  w  n',
    'u^ i  i  i  i  i  i  i  r  v^ w< w  n',
    'u  x  x> y^ r  r  r  r  r  v  v  v  n',
    'u  x  z^ y  r  A< A  A  A  A  B< B  B',
    'u  x  z  y  A  A  A  A  A  A  C  C> B',
    'u  x  y  y  A  G  E  a  a  a  c  c  D^',
    'u  u  u  b  A  G  E  a  E^ a  c  D  D',
    'g  g  u  b  A  G  E  E  E  a  c  D  F^',
    'g  d  u  b  A  G  G  G  G> av c  D  F',
    'g  d  u  bv A  c< c  c  c  c  c  F  F',
    'g  dv u  e< e  e  e  u  F  F  F  F  f^',
    'g  g> u  u  u  u  u  u  f  f  f  f  f',
  ],
  { revision: 1, curls: true, core: 'z' },
);

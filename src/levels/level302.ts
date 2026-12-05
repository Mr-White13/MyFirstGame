import { levelFromMap } from './levelMap';

/** Level 302 — World 4, Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 30200, attempt 22), score 70 (Very hard). */
export default levelFromMap(
  302,
  [
    'i< i  i  i  i  j< j  j  k< k  k  k  k',
    'l  l  l  l  l  l  l^ j  m  m  m> n^ E',
    'q  q  o^ p  p> l  l  j  m  n  n  n  E',
    'q  q  o  o  o  o  q^ j  m  n  r< r  E',
    'q  q  s< s  s  q  q  j  t^ n  n  r  E',
    'q  q  q  q  q  q  j  j  t  t  t  r  E',
    'q  j  j  j  j  j  j  u^ v^ w  w> x^ E',
    'q  j  D  D  D  D  u  u  v  w  y^ x  E',
    'z^ D  D  A< A  D  u  y  y  y  y  x  E',
    'z  C  C  C  A  D  u  y  B  B  B> x  E',
    'z  C  z  Cv A  Dv u  y  B  G  G  G  Ev',
    'z  z  z  A  A  f  u  B  B  G  F^ G  G',
    'f  f  f  f  f  f  u  u  G< G  F  H^ G',
    'f  a  a  a  a> h  h  u  F  F  F  H  G',
    'f  a  b  b> c^ e  h  u  d  H  H  H  G',
    'f  a  c  c  c  e  h  u  d  d  d  d> G',
    'f  a  e< e  e  e  h  u  G  G  G  G  G',
    'fv g  g  g  g  g> hv u  u  u  u  u  u',
  ],
  { revision: 1, curls: true, core: 'w' },
);

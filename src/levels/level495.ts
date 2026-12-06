import { levelFromMap } from './levelMap';

/** Level 495 — World 5, normal level: portals, mirrors, bombs, generated from tools/level-plan.json (seed 59400, attempt 5), score 73 (Very hard). */
export default levelFromMap(
  495,
  [
    'j^ k< k  m  m  m  m  l< l  l  l  l  l',
    'j  j  j  mv n  n> m  u  o^ p  p  p> l',
    'q< q  r^ @0 n  @1 m  u  o  p  s< s  l',
    't^ q  r  u< u  m  m  u  o  o  o  s  l',
    't  r  r  #  u  u  u  u  s  s  s  s  l',
    't  v  v  v  v  v> B  B  B  B  B  l  l',
    't  v  w< w  w  w  B  x< x  \\  B  l  y^',
    't  z  z> A  A> w  B  /  x  x  B  B> y',
    't  z  /  A  w  w  B  B  B  B  D  /  y',
    't  t  t  A  A  C< C  H  H  B  D  y  y',
    'h  @0 t  t  t  \\  C  F  H  B  D  D> d',
    'h  a  a  a  e  E^ C  Fv H  B  d  d  d',
    'h  a  G^ a  e  E  C  H< H  B  d  I  I',
    'h  a  G  a  e  E  C  C  B  B  d  I  Iv',
    'h  av G  a  e  E  b^ C  c  c^ dv I  E',
    'h  h  G  G  e  E  b  b  c  c  f  E  E',
    'g  h  h  @1 ev E  E  b  f< f  f  E  i',
    'g  g> h  h  h  h> E  E  E  E  E  E  iv',
  ],
  { revision: 1, lives: 1, curls: true, bombs: ['f', 's', 'v'] },
);

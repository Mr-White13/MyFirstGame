import { levelFromMap } from './levelMap';

/** Level 348 — World 4, mixed level: mirrors and armour, full board, long arrows, generated from tools/level-plan.json (seed 38200, attempt 16), score 72 (Very hard). */
export default levelFromMap(
  348,
  [
    'i< i  i  i  i  j< j  k< k  l  l> p  r',
    't  t  t  t  t  \\  j  j  k  m< m  p  r',
    't  n  n  n  n> o  o  j  k  p  p  p  r',
    't  v  v  v  v  v  o  o> k  p  p  p  r',
    't  v  q  q  q  q  q  q  k  k  k  pv r',
    't  v  v  v  v  u  u  qv r^ s< s  /  r',
    't  t  t  t> v  uv u  w  r  r  r  r  r',
    'B  B  B  v< v  w< w  w  x^ y^ A  y  z^',
    'B  .  C  C  D  D  D  x  x  y  Av y  z',
    'B  B> E  C  C  C> Dv x  /  y  y  y  z',
    'E< E  E  F< F  \\  x  x  G  G  G  G> z',
    'd  d  d  d  F  H  x  G  G  z  z  z  z',
    'd  #  #  H^ F  H  x  a  a> z  z  z  z',
    'd  b  b> H  H  H  x  a  /  z  z  h  h',
    'd  b  x  x  x  x  x  a  a  z  z  h  c^',
    'd  b  d  d  d  d  d  d> a  e  e> h  c',
    'd  d  d  f< f  g  g  g  a  a  a  h  c',
    'g< g  g  g  g  g  h< h  h  h  h  h  c',
  ],
  { revision: 1, curls: true, armored: ['d', 'z'] },
);

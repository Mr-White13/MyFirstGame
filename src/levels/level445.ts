import { levelFromMap } from './levelMap';

/** Level 445 — World 5, normal level: portals, mirrors, generated from tools/level-plan.json (seed 54402, attempt 12), score 71 (Very hard). */
export default levelFromMap(
  445,
  [
    'e^ h  h  h  h  k  r  m  m  f< f  i  g^',
    'e  hv j  l  k  k  r  m  m  @0 f  iv g',
    'e  j< j  l  kv /  r  r  m  m  f  f  g',
    'e  l  l  l  t  t  t  r  m  m  @1 g  g',
    'e  lv v  v  v  v  t  r  m  m  m> g  n^',
    'e  e  /  p  p  v  t  r  r  r  r  g  n',
    'o  o  o  o> pv v  t  t  t  t  r  r  n',
    'o  q< q  q  v  v  B  B  B  t  y  rv n',
    'o  o  o  o  v  #  B  s^ B  tv y  n  n',
    'v  v  v  v  v  #  B  s  B  B  y  n  u^',
    'v  w  x  x  x  x  B  s  @0 B  y  n  u',
    'vv w  w  w  w> xv B  B  A  B  yv n  u',
    'c  c  c  c  z< z  z  z  A  B  n  n  u',
    'c  d  d  c  c  \\  c  z  Av B  a  a  u',
    'c  .  d  /  c  c  c  z  z  Bv b  a  u',
    'c  d  d  C  C  C  C> D^ z  @1 b  av u',
    'c  d  z  z  /  D  D  D  z  u  b  b> u',
    'cv d  d> z  z  z  z  z  z  u  u  u  u',
  ],
  { revision: 1, lives: 1, curls: true },
);

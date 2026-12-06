import { levelFromMap } from './levelMap';

/** Level 465 — World 5, normal level: portals, armor, locks, generated from tools/level-plan.json (seed 56405, attempt 8), score 73 (Very hard). */
export default levelFromMap(
  465,
  [
    'm  m  m  m  m  m  k  k  k  k  k  k  k',
    'j  j  f< f  f  m  k  g^ h^ g  g  o  k',
    'j  l  l  n  f  m  k  g  h  h  g  o  k',
    'j  l  n  n  f  m  k  g  g  g  g  o  i^',
    'jv l  n  f  f  m  kv @0 r  r  r  o  i',
    's  lv n  v  m< m  q  q  q  q  r  o  i',
    's  n< n  v  v  v  v  v  v  q  r  ov i',
    's  A  p  p  p> u  u  y  v  qv r  r> i',
    'sv A  p  t< t  t  u  y  v  z  z  z  z',
    'c  A  p  p  p  t  uv y  v  @1 v< v  z',
    'c  A  A  A  A  t  b  y  v  w< w  v  z',
    'c  c  c  x  A  b  b  y  v  v  v  v  z',
    'c  c  c  xv A  b  y< y  z< z  z  z  z',
    'c  E  A< A  A  b  e  e  e  B  B  B  B',
    'c  E  E  E  E  b  e  B< B  B  C< C  B',
    'c  @1 D  D> Ev b  e  e  e  e  e  C  B',
    'c  a< a  a  b< b  @0 a  a  a  e  C  B',
    'cv d< d  a  a  a  a  a  e< e  e  C  B',
  ],
  { revision: 1, lives: 1, curls: true, armored: ['e', 'C'], locks: { j: 'k', n: 'g', v: 'q' } },
);

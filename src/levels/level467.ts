import { levelFromMap } from './levelMap';

/** Level 467 — World 5, hard level: twins, portals, locks, armor (second pass: looser depth, score and CI floors), generated from tools/level-plan.json (seed 106708, attempt 16), score 81 (Very hard). */
export default levelFromMap(
  467,
  [
    'E   E   E   E   E   E   A<  A   L   L   L   C<  C   C   C   D^',
    'Ev  k   k   Q   @0  A   A   A   L   F<  F   F   F   G^  C   D',
    'M   O   k   Q   H^  I<  I   I   L   L   K   G   G   G   C   D',
    'M   O   k   Q   H   J   J>  I   I   L   K   K   K   K>  C   D',
    'M   O   k   Q   H   J   U   U   I   L   L   L   L   L   L>  D',
    'Mv  O   k   Q   H   H   H   U   N   N   N>  T   T   D   D   D',
    'O   O   k   Q   Q   Q   Q   U   N   R   R   R   T   D   V   V',
    'Ov  k   k   P   P   P>  Qv  U   N   N   S   Rv  T   T   T   V',
    'k   k   a0  a0  a0  U   U   U   @1  N   S   S   S   S>  Tv  V',
    'k   b   a0  c   c   Uv  X   X   X   i   i   i   i   i   i   Vv',
    'k   b   a0  W^  c   X   X   .   Xv  i   @0  Y<  Y   Z^  i   h',
    'k   b   a0v W   c   a   a>  e   e   Z   Z   Z   Z   Z   i   h',
    'k   b   b   W   c   a   d   d   e   p   p   p   p   @2  i   h',
    'k   k   bv  W   cv  a   a   dv  ev  p   g   h   h   h   i   h',
    'q   k   n   l   l   f<  f   f   o   p   gv  hv  m   h   iv  h',
    'q   k   n   @2  l   j   j>  f   o   p   m   m   m   h   h   h',
    'q   kv  n   n   lv  o   o   o   o   p   mv  v   v   v   v   v',
    'q   q   q   n   n>  ov  s   s   s   p   p>  v   t   t   t   v',
    'x   x   qv  r<  r   s<  s   r   s   s   s   s   @1  u   tv  v',
    'x   w   w   w   r   r   r   r   B   B   B   s   u<  u   v<  v',
    'x   wv  z   w   z   z   z   z   z   z   B   s   s   s   s   s',
    'x   x>  z   z   z   y   y   y   y>  zv  B   B   B   B   B   B>',
  ],
  { revision: 1, tier: 'hard', curls: true, armored: ['k', 'p', 'y'], twins: [['b', 'U'], ['e', 'M'], ['l', 'K'], ['o', 'O']], locks: { k: 'N', A: 'T', D: 'S', X: 'Z' } },
);

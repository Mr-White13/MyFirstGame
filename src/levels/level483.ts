import { levelFromMap } from './levelMap';

/** Level 483 — World 5, normal level: twins, core, locks, generated from tools/level-plan.json (seed 58215, attempt 6), score 78 (Very hard). */
export default levelFromMap(
  483,
  [
    'G   G   G   G   G   C   C   A<  A   A   A   C   C   C   C>  D^',
    'G   E<  E   F^  G   G>  C   C   C   C   C   C   D   D   H^  D',
    'G   I^  E   F   F   F   F   F   F   K   J<  J   D   M   H   D',
    'G   I   E   E   E   K<  K   K   K   K   L^  J   D   M   M^  D',
    'G   I   Q   Q   a   L   L   L   L   L   L   J   D   M   M   D',
    'G   I   I   Q   a   L   Y   N   N   N>  O^  J   D   D   D   D',
    'P^  S   Q<  Q   a   L   Y   N   R   R>  O   O   O   O   O   O',
    'P   S   S   S>  a   L   Y   T   T   T   T>  U   U   U>  V   V>',
    'P   W   W   W>  a   X^  Y   Y   Y>  U   U   U   Z   Z   V   Z^',
    'P   W   a0< a0  av  X   X   X   X   X   X   b   b>  Z   Z   Z',
    'P   W   W   a0  P   m   m   m   m   m   X   X   X   c   c>  d^',
    'P   P   P   P   P   m   e   e   e>  m   m   m   X   X   f^  d',
    'p   p   p   p   l   m   e   g   g>  f   f   f   f   f   f   d',
    'h^  r   r   p   l   m   e   g   i^  f   j   j   j   j   j>  d',
    'h   s   r   p   l   m   i   i   i   f   n   n   n   n   n   k^',
    'h   s   r   p   lv  m   m   m   m   m>  nv  o   o>  k   k   k',
    'h   s   r   p   p>  B   B   B   B   B   B   o   y   y   y   y',
    'h   s   r   r   r   r   r   q^  x   q   B   o   y   v   v   y',
    'h   s   w   w   w   w   rv  q   x   q   B   o   y   y   v   y',
    'h   s   s   s   s>  w   z   q   x   q   B   t^  u   u>  vv  y',
    'h   w<  w   w   w   w   z   q   xv  q   B   t   t   t   t   yv',
    'h   z<  z   z   z   z   z   q   q   q   B   B   B   B   B   B>',
  ],
  { revision: 1, curls: true, core: 'i', twins: [['e', 'T'], ['f', 'X'], ['g', 'U'], ['t', 'N']], locks: { y: 'q', B: 'j', M: 'm', P: 'p' } },
);

import { levelFromMap } from './levelMap';

/** Level 342 — World 4, bombs and armour level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 36200, attempt 1), score 73 (Very hard). */
export default levelFromMap(
  342,
  [
    'g< g  g  h  h  h  h> i  i  i  i  i  i>',
    'p  p  g  h  h  h  h  i  j^ k  k> l^ m^',
    'p  n  n> i  i  i  i  i  j  k  o^ l  m',
    'p  n  n  n  n  n  n  n  j  k  o  l  m',
    'p  n  n  p  p  p  p> n  j  o  o  l  m',
    'p  n  n  p  q  q> j  j  j  l  l  l  m',
    'p  p  p  p  q  j  j  u  u  u  u  m  m',
    'r< r  r  r  q  j  s^ u  t< t  uv s  v^',
    'w  w  w> r  q  j  s  s  s  s  s  s  v',
    'w  x^ e  e  q  C  C  C  C  C  z  y^ v',
    'w  x  .  e  q  C  A  A  A  C  zv y  v',
    'w  x  e  e  q  C  A  y  A  A> y  y  v',
    'x  x  e  B^ q  C  C> y  y  y  y  v  v',
    'x  c  e  B  B  F  F  F  F  v  v  v  f',
    'D^ c  e  E^ F< F  a< a  F  v  b  b> f',
    'D  cv e  E  D  D  d^ a  F  v  b  f  f',
    'D  e< e  E  E  D  d  a  F  v  f< f  v',
    'D  D  D  D  D  D  a  a  F  v  v  v  v',
  ],
  { revision: 1, curls: true, bombs: ['a', 'x', 'A'], armored: ['o', 'w'] },
);

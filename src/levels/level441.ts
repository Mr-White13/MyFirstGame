import { levelFromMap } from './levelMap';

/** Level 441 — World 5, easy level: portals, locks, generated from tools/level-plan.json (seed 54007, attempt 2), score 72 (Very hard). */
export default levelFromMap(
  441,
  [
    'g^ h  h  h  k  m  h  h  h  h  h  h> i^',
    'g  h  j< j  kv m  h  n  n  n  n  l^ i',
    'g  h  m^ j  j  m  h  n  v  v  nv l  i',
    'g  h  m  m  m  m  h  n  v  o  o  l  i',
    'g  h  h  h  h  h  h  n  v  v  o  l  i',
    'g  g  @0 r  r  r  r  r  r  v  ov p^ i',
    'q^ g  A  A  A  A  B  r< r  v  v  p  s^',
    'q  q  q  q  q  A  B  t< t  t  v  p  s',
    'u^ x  x  x  q  A  B  B  B  t  vv p  s',
    'u  x  w^ x  q  A  A  A  B  t  p  p  s',
    'u  xv w  w  w  @1 E  A  B  t  s  s  s',
    'u  y  y  y  y  y> E  A  B  t  s  f  f',
    'u  E  E  E  E  E  E  A  B  t  s  s  f',
    'u  E  z< z  b  b  e  Av Bv @0 C  C> f',
    'D^ E  a  z  b  c  e  f  f  f  f  f  f',
    'D  Ev a  z  b  c  e  f  F< F  @1 F  F',
    'D  a< a  z  bv cv e  f  d  F  F  F  d^',
    'D  D  D  z  z  e< e  fv d  d  d  d  d',
  ],
  { revision: 1, curls: true, locks: { h: 'B', m: 'v', A: 'd' } },
);

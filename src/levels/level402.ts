import { levelFromMap } from './levelMap';

/** Level 402 — World 5, easy level: portals, generated from tools/level-plan.json (seed 50111, attempt 11), score 75 (Very hard). */
export default levelFromMap(
  402,
  [
    'm< m  m  m  m  m  n< n  n  n  n  n  n',
    'r  r  r  r  r  m  m  o^ p  p> x  B  q^',
    'rv v  v  v  s< s  s  o  p  o  x  B  q',
    'H  v  t^ @0 s  s  s  o  p  o  x  B  q',
    'H  v  t  t  s  u< u  o  o  o  x  B  q',
    'H  vv F  t  w^ @1 u  u  x< x  x  B  q',
    'H  F  F  y^ w  z< z  u  A  A> @0 Bv C^',
    'H  F  I  y  w  D^ z  E^ A  G  G  G  C',
    'H  Fv I  y  w  D  z  E  A  G  J  Gv C',
    'Hv I< I  y  w  D  z  E  A  G  J  b  C',
    'h  h  h  h  w  w  E  E  A  J< J  b  C',
    'h  K  E  E  E  E  E  a  a  a  a  b  C',
    'h  Kv E  L^ a< a  a  a  b< b  b  b  c^',
    'h  h  E  L  d^ e  e  e  e  e  e> i  c',
    'g  h  E  L  d  e  l  l  f< f  i  i  c',
    'gv h  E  @1 d  e  l  f  .  f  i  c  c',
    'h< h  E  E  d  l  l  f  f  f  i  i> j^',
    'k  k  k  k  k> l  l> j  j  j  j  j  j',
  ],
  { revision: 1, curls: true },
);

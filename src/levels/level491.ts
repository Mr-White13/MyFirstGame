import { levelFromMap } from './levelMap';

/** Level 491 — World 5, easy level: twins, portals, mirrors, generated from tools/level-plan.json (seed 59002, attempt 10), score 74 (Very hard). */
export default levelFromMap(
  491,
  [
    'h  h  h  h  h  h> i^ j  j  j  j  j> k^',
    'h  i  i  i  i  i  i  j  l< l  @0 k  k',
    'h  m  m> n  n  n  n> j  o  o> k  k  p',
    'm  m  n  n  r  r  r  /  o  @1 k  p^ p',
    'm  q^ n  r  r  u  rv x  o  o  s^ p  p',
    'm  q  t< t  t  u  u> x  /  o  s  p  p',
    'm  q  q  q  t  t  \\  x  x  x  s  p  p',
    'm  v< v  v  v  v  w^ x< x  x  s  s  s',
    'm  \\  z  z  z  v  w  w  w  w  w  w  s',
    'y  y> zv A  z  v  @0 F  F  F  F  F  F',
    'y  c  c  A  z  A^ F  F  B< B  B  B  B',
    'y  y  c  A  z  A  F  C  C  C> E  E  B',
    'g  g  c  A  A  A  F  C  C  D< D  Ev B',
    'g  \\  c  c  F< F  F  b  b  b  b  b  B',
    'g  d  d  c  @1 G  b  b  G^ a  a> bv B',
    'g  d  d  cv d^ G  G  G  G  f  f  B  B',
    'g  d  d  d  d  #  e^ G  G  G  f  B  f^',
    'gv d  d  d  d  d  e  G  G  G  f  f  f',
  ],
  { revision: 1, curls: true, twins: [['d', 'r'], ['g', 'F'], ['y', 'z']] },
);

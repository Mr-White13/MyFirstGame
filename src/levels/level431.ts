import { levelFromMap } from './levelMap';

/** Level 431 — World 5, easy level: twins, mirrors, generated from tools/level-plan.json (seed 53000, attempt 5), score 73 (Very hard). */
export default levelFromMap(
  431,
  [
    'j  j  j  j  j> k  k> l  l  l  l  l  l>',
    'j  v  v  v  \\  k  l  l  m< m  n^ o< o',
    'j  y  p^ v  q^ k  k  u  r^ m  n  /  o',
    'j  y  p  v  q  u  u  u  r  m  n  s^ o',
    'j  y  p  v  q  u  /  t  t  t> n  s  o',
    'j  y  p  v  q  u  u> t  s  s  n  s  o',
    'j  y  y  v  v  v> w^ t  s  n  n  s  x^',
    'j  j  yv /  w  w  w  z^ s  s  s  s  x',
    'A^ C  C  C  w  B^ #  z  z  z  z  z  x',
    'A  C  A  C  w  B  G  G  x  x  x  x  x',
    'A  C  A  C  C> B  G  D^ x  I  I  I  I',
    'A  A  A  E< E  B  G  D  x  I  /  B  I',
    'F< F  H  h  E  B  G  G> x  x  B  B  I',
    'H^ F  H  h  E  B  B  B  B  B  B  I< I',
    'H  H  H  h  E  a^ g  g  c  c  c  c  c',
    'e  b^ h  h  E  a  a  g  cv d< d  d  d',
    'ev b  h  f^ g< g  g  g  f  f  f  f  f',
    'b  b  hv f  f  f  f  f  f  i< i  i  i',
  ],
  { revision: 1, twins: [['h', 'I'], ['p', 'F'], ['q', 'E']] },
);

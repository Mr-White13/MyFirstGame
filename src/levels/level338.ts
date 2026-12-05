import { levelFromMap } from './levelMap';

/** Level 338 — World 4, walls and mirrors level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 33201, attempt 23), score 74 (Very hard). */
export default levelFromMap(
  338,
  [
    's^ t< t  t  t  t  u< u  u  u  u  u  u  u  v  v^',
    's  w  w  w  w> t  \\  x  x  x  x> /  A  A  v  v',
    's  w  w  z  z  t  t  t  y< y  y  y  .  A  v  v',
    's  z< z  z  J  J  J  G  \\  D  D  y  A< A  v  v',
    's  s  s  s  s  s  J  G  B^ D  y  y  C  v  v  v',
    'N  N  N  N  N  N  J  G  B  D  y  O  Cv v  v  v',
    'N  N  N  N  N  N  J  G  B  D  D> O  O  O  O  E^',
    'N  N  F< F  F  F  J  G  G  G  G  G  G> H^ O  E',
    'N  N  I  I> /  F  Jv F  F  F  K^ L< L  H  O  E',
    'N  M  M  M  M> F  F  F  b  F  K  \\  L  H  O  E',
    'Nv #  #  #  b  b  b  b  b  F  K  K  L  H  Ov E',
    'a  a  a  a  b  q  q  q  #  F  F  K  H  H  E  E',
    'R  R  R  a  b  q  i  i  P  P> F  K  E  E  E  Q^',
    'R  c  Rv a  b  q  l  i  P  g  E  E  E  Q  \\  Q',
    'c  c  a< a  bv q  l  i  P  g  E  h  \\  Q  Q  Q',
    'cv q  q  q  q  q  l  i  \\  g  g  h  h  d^ e  e>',
    'p  q  j  j  j  \\  l  i  f< f  gv o  h  d  e  h^',
    'p  q  j  k  j  l  l  iv #  f  f  o  h  d  e  h',
    'p  q  jv kv j  lv n  n  n  f  f  o  h  d  e  h',
    'p  q  m< m  j  j  j  j  n  f  f  o  h  d  e  h',
    'p  q  q  m  m  n< n  n  n  f  f  ov h  h  e  h',
    'p  p> q  q  q  q> r  r  r  r  r  r  r> h  h  h',
  ],
  { revision: 1, curls: true },
);

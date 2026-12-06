import { levelFromMap } from './levelMap';

/** Level 406 — World 5, normal level: portals, bombs, armor, generated from tools/level-plan.json (seed 50501, attempt 1), score 75 (Very hard). */
export default levelFromMap(
  406,
  [
    'F  t< t  t  t  t  t  A  A  A  A  A  A  A  A  u^',
    'F  v^ z  z  w< w  t  A  J  J  J  J  J  @0 A  u',
    'F  v  z  v  v  w  t  A  J  x< x  y< y  u  u  u',
    'F  v  zv v  w  w  t  A  J  H  x  x  y  y  y  O',
    'F  v  v  v  A< A  A  A  J  H  H  x  x  x  O  O',
    'F  F  C  C  C  C  C  C  J  J  H  H  K  K  O  B^',
    'L  F  Cv D  D  D  D> C  C  J  J  H  K  E^ O  B',
    'L  Fv @1 G< G  G  G  G  G  M  J  Hv K  E  O  B',
    'L  I< I  I  M  M  M  M  M  M  J  J> K  K> O  B',
    'Lv f  f  I  Mv N< N  I  e  O< O  O  O  O  O  B',
    'f  f  @0 I  I  I  I  I  e  e  B  B  B  B  B  B',
    'f  P< P  R  R  R  R  R  R  e  B  Q< Q  Q  Q  Q',
    'f  b  P  Rv S< S  d  d  R  e  B  B  B  B  B  Q',
    'f  b  P  c  c  S  d  R  R  e  k  k  k  k  k  a^',
    'f  bv P  cv S  S  dv R  r  ev k  s  s  s  s  a',
    'fv @2 P  P  P  P  P  R  r  i  k  s  j  j  s  a',
    'p  p  p  p  p  p  r  r  r  i  k  s  a  j  s  a',
    'p  g< g  g  g  g  r  h^ i< i  k  s  a  jv s  a',
    'p  l  l  l  n  q  r  h  h  k< k  s  a  a  a  a',
    'p  m  m  lv n  q  r  h  h  h  h  s  s  s  s  s',
    'p  mv @1 n< n  q  r  h  h  h  h  @2 o< o  o  s',
    'pv q< q  q  q  q  r  r  r  r  r  r  r  r> o  sv',
  ],
  { revision: 1, curls: true, bombs: ['k', 't', 'M'], armored: ['v', 'G', 'I'] },
);

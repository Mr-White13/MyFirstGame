import { levelFromMap } from './levelMap';

/** Level 442 — World 5, normal level: twins, portals, armor, generated from tools/level-plan.json (seed 54100, attempt 15), score 75 (Very hard). */
export default levelFromMap(
  442,
  [
    'u  u  u  u  z  z  z  B  B  B  B  s  s> t  t  t>',
    'uv v  v> u  z  w^ z  B  x  x> B  y  y> t  t  t',
    'J  J  J  J  zv w  z  B  x  A^ B  B  B> t  t  t',
    'J  C  C> J  J  J  J  B  x  A  A  A  A  t  t  t',
    'J  C  d  x  x  x  x  B  x  D  D  D> A  A  A  E^',
    'J  C  d  x  @0 F^ x  x  x  D  G^ @1 G  G  G  E',
    'J  d  d  x  x  F  H< H  I^ D  G  G  G  E  E  E',
    'Jv d  Q  Q  Q  F  K^ H  I  D  L< L  L  L  L  f',
    'd  d  Q  a  Q  F  K  H  I  I  I  I  I  I  L  f',
    'd  M^ Q  a  @2 F  K  H  H  K  K  P  P  P  N^ f',
    'd  M  Q  a  O^ F  K  K  K  K  P< P  N  N  N  f',
    'd  M  Qv a  O  F  O  O  O  O  O  k  N  R^ @2 f',
    'd  M  a< a  O  O  O  b  b  b> c^ k  N  R  f  f',
    'dv p  p  p  p  p  p  b  e< e  c  k  N  R  fv R',
    'o  p  i  g< g  g  p  b  c  e  c  k  N  R  R  R',
    'o  p  i  h  @1 g  p  b  c  e  c  k  N  N  N  N',
    'o  p  i  hv g  g  p  b  c  c  c  k  k  k  k  N',
    'o  p  i  o  o  o  p  p  q  q  q  q  q  q  k  N',
    'o  i< i  o  j^ o  l  p  q  m  m  m  m  q  kv N',
    'o  o  o  o  j  o  lv p  q  m  n  n  n  n  n  N',
    'j  j  j  j  j  o  @0 p  q  mv nv N  N  N  N  N',
    'o< o  o  o  o  o  p< p  q  q> r  r  r  r  r  r>',
  ],
  { revision: 1, curls: true, armored: ['h', 'z', 'A'], twins: [['a', 'r'], ['b', 'm'], ['n', 'N'], ['I', 'Q']] },
);

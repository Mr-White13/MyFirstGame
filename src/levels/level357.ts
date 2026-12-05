import { levelFromMap } from './levelMap';

/** Level 357 — World 4, bombs and armour level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 36900, attempt 12), score 73 (Very hard). */
export default levelFromMap(
  357,
  [
    't^ u< u  u  u  u  u  v< v  v  v  u  u  u  u  u',
    't  w  w  w  w  w> u  u  u  u  u  u  D  D  x^ u',
    't  w  B  B  B  B  B  K  K  K  K  K  K  D  x  u',
    't  w  B  y< y  y  B  K  z^ A^ A  A  K  D  x  x',
    't  w  w  w  w  B< B  K  z  A  A  A  K  D  O  x',
    't  t  t  t  t  C^ K  K  z  K  K  K  K  D  O  x',
    'a  a  a  a  t  C  C  C  z  K  L  L  L  Dv O  E^',
    'a  m  m  a  a  a  a  C  z  K  L  O  O  O  O  E',
    'a  F^ m  G< G  C  C  C  z  K  L  O  H  H  H> E',
    'a  F  m  I^ G  C  J  J  J  K  L  O  H  M  M  E',
    'a  m  m  I  G  C  Jv K< K  K  Lv O  H  f  Mv E',
    'a  m  G  G  G  C  N< N  N  N  N  Ov H  f  E  E',
    'a  m  i  P< P  Q^ R< R  R  S  S  S> H  f  d  d',
    'av m  i  b^ P  Q  Q  Q  Q  S  H  H  H  f  d  c^',
    'm  m  i  b  P  g  g  g  Q  S  f  f  f  f  dv c',
    'm  e^ i  b  P  g  S  S  S  S  fv p  p  p  p  p',
    'm  e  i  b  b  g  g  g  g  g  g> p  h  h  h> p',
    'm  e  i  i  i  i> j  l  l  l  l  p  h  n  n  p',
    'm  e  e  j< j  j  j  l  k< k  lv p  h  n  h  p',
    'm  m  m  m  m  m  m> l  l  l  s  p  h  nv h  p',
    'o  o  o  o  o  o> r  r  r  l  s  p  h  h  h  pv',
    'o  q  q  q  q  q  q  q> r  r> s  s  s  s  s  s>',
  ],
  { revision: 1, curls: true, bombs: ['a', 'j', 'O', 'Q'], armored: ['u', 'v', 'M'] },
);

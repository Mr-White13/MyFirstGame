import { levelFromMap } from './levelMap';

/** Level 358 — World 4, mixed level: a Core Arrow behind mirrors, full board, long arrows, generated from tools/level-plan.json (seed 38802, attempt 24), score 76 (Very hard). */
export default levelFromMap(
  358,
  [
    'E  J  J  J  K  K  K  B^ G  G  G  G  G  G  C< C',
    'E  J  D^ J  K  E^ K  B  B  B  F  F  F> G  G  G>',
    'E  J  D  D  K  E  K  H  H> B  B  B  B  B  B  I^',
    'E  J  J  J> K  E  K  K> L  L  L  L  /  L^ B  I',
    'E  K  K  K  K  E  /  M^ L  N  N> L  L  L  B  I',
    'E  E  E  E  E  E  Q^ M  L  /  O^ /  P^ B  B  I',
    'L  L  L  L  L  L  Q  M  L  R^ O  S^ P  P  P  P',
    'a  a  a  a> b^ L  M  M  L  R  O  S  S  S  S  S',
    'a  c^ \\  b  b  L  L  L  L  R  O  d^ f  f  f  S',
    'a  c  c  b  R  R  R  R  R  R  O  d  e< e  fv S',
    'g  g> c  b  R  i  i  i  i  i  i> d  d  e  e  S',
    'g  h^ c  b  R  i  j< j  j  j  j  k< k  #  e  S',
    'g  h  h  b  R  R  R  R  R  R  m  m  k  e  e  S',
    'g  g  h  b  b  b  b  b  b  l^ m  k  k  e  /  m^',
    'p  p  p  p  p  p  n  n> b  l  m  k  e  e  k  m',
    'p  o  o  o  o> p  n  b  b  l  m  k  k  k  k  m',
    'x  x  x  x  p< p  n  n  n  l  m  m  m  m  m  m',
    'x  q< q  q  q  r< r  r  n  l  s< s  s  s  #  t^',
    'x  r  r  r  r  r  r  r  n  l  t  t  t  t  t  t',
    'x  r  r  y  y  y  y  z^ n  n  t  u^ w  w  w  u',
    'x  r  r  v< v  v  y  z  A< A  t  u  w  w  wv u',
    'xv y< y  y  y  y  y  z  z  A  t  u  u  u  u  u',
  ],
  { revision: 1, curls: true, core: 'j' },
);

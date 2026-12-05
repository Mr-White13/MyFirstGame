import { levelFromMap } from './levelMap';

/** Level 313 — World 4, hard mirror level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 32412, attempt 13), score 75 (Very hard). */
export default levelFromMap(
  313,
  [
    'w  w  w  w  w> x^ y  y  y  y> z  z  z  z  z  z>',
    'w  \\  E  E  E  x  x  I  I  z  z  G  G  G  G  A^',
    'w  w  w  F  E  B^ I  I  /  z  #  G  C  C> G  A',
    'D^ E^ F< F  E  B  I  G< G  G  G  G  C  G  G  A',
    'D  E  E  E  E  B  I  J  J  J  H< H  C  G  \\  A',
    'D  D  D  D  D  B  Iv J  G  J  J  J> C  G  A  A',
    'b  K^ /  B  B  B  P  L^ G  M< M  #  #  G  N^ O^',
    'b  K  K  K  P< P  P  L  G  G  G  G  G  G  N  O',
    'b  b  b  K  h  h  h  L  L  L  L  L  L  N  N  O',
    'Q  Q  b  K  h  \\  a  a  a  a  a  c  d  N  O  O',
    'Qv b  b  K  h  R^ a  S< S  S  a  c  d  N  T^ U^',
    'b  b  /  V^ h  R  a  a  a  S  av c  d  N  T  U',
    'bv e  e  V  h  R  S  S  S  S  c  c  d  N  T  U',
    'g  g  e  V  h  R  R  R  R  c< c  d< d  T  T  U',
    'g  e< e  V  h  i  f< f  j  j  j  j  j  j  U  U',
    'gv h< h  h  h  i  i  i> jv k  k  k> U  U  U  l^',
    'u  u  u  u  k  k  k  k  k  k  m  m  m  m  m> l',
    'u  n^ /  u  u  u  m  m  m  m  m  r  r  p  p  l',
    'u  n  s  o  o> u  m  /  p< p  p  \\  r  q^ p  l',
    'u  n  s  o  u  u  m  t  t  t  p  r< r  q  p  l',
    'u  n  s  o  o  s^ m  tv m  #  p  p  p  p  p  l',
    'uv n  s  s  s  s  m  m  m  v< v  v  v  v  v  l',
  ],
  { revision: 1, tier: 'hard' },
);

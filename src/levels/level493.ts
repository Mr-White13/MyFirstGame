import { levelFromMap } from './levelMap';

/** Level 493 — World 5, hard level: twins, portals, core, mirrors, generated from tools/level-plan.json (seed 59235, attempt 7), score 76 (Very hard). */
export default levelFromMap(
  493,
  [
    'D  J  J  J  B  y  y  y  y> z^ A  A  A  A  A  A>',
    'D  J  B< B  B  z  z  z  z  z  @0 H  H  \\  C< C',
    'D  J  D  D  D  D> E  E> F^ G^ K  I  H  H> I^ C',
    'D  J  D  G  G  G  E  F  F  G  K  I  I  I  I  C',
    'D  Jv D  G  M  G  F  F  G  G  K  K> /  L  L> C',
    'D  D  D  G  M  G  G  G  G  \\  L  L  L  L  C  C',
    'M< M  M  M  M  @1 N< N  N  N  L  O< O  O  P< P',
    'Q^ R< R  R  R  R  R  R  S^ T^ L  L  L  O  T  P',
    'Q  @2 Q  /  U  U> V  R  S  T  a  a  a  O  T  P',
    'Q  Q  Q  V< V  V  V  W^ S  T  a  /  a  O  T  P',
    'X^ b  b  b  b  e  #  W  S  T  a  a> O  O  T  P',
    'X  X  X  X  bv e  #  W  S  T  T  T  T  T  T  c^',
    'd^ h  h  h  e< e  #  W  S  S  S  S  S  S  c  c',
    'd  h  f  f  f  f> W  W  g  g  g  g  g  g  c  g^',
    'd  hv w  w  w  w  W  i  i  i  i  i  i> g  g  g',
    'd  n  w  j< j  #  W  m  v  v  v  k  k> \\  u  l^',
    'd  n  w  @1 j  o  o  m  v  m^ v  v  v  v  u  l',
    'd  n  w  j  j  o  x  m  m  m  \\  p  p  v  u  u',
    'd  nv w  j  o< o  x  p^ @2 q< q  r^ p  v  v  u',
    'd  d  w  w  w  t  x  p  r  r  r  r  p  @0 v  u',
    's^ d  d  d  w  tv x  p  p  p  p  p  p  u^ vv u',
    's  s  s  s  w  w> x  x  x  x  x  x  x> u  u  u',
  ],
  { revision: 1, tier: 'hard', core: 'U', twins: [['g', 'R'], ['h', 'x'], ['w', 'N'], ['L', 'O']] },
);

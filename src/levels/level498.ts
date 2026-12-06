import { levelFromMap } from './levelMap';

/** Level 498 — World 5, normal level: portals, core, mirrors, bombs, generated from tools/level-plan.json (seed 59704, attempt 16), score 74 (Very hard). */
export default levelFromMap(
  498,
  [
    't  t  t> u  u  u  u  u  u> G  G  G  G  H  B  B',
    't  v^ @0 u  w  w  w  w  w> x  x  x> G  H  @1 B',
    't  v  v  u  w  y< y  y  x  x  \\  z^ G  H  H  B',
    't  A^ v  u  u  u  u  u  x  z  z  z  G  /  H  Bv',
    't  A  v  C< C  C  C  C  C  z  D< D  G  G  H  H',
    't  A  v  v  v  v  v  v  C  E^ F^ D  D  G  G> Hv',
    't  A  \\  I^ J^ @2 C  C  C  E  F  F  F  f  f  f',
    'A  A  I  I  J  J  J  J  J  E  E  E  F  F  L  f',
    'A  I  I  K< K  K  K  K  J  \\  L< L  L  L  L  f',
    'A  I  M< M  a  N^ b  K  J  O  O> Q  Q  Q  Q  f',
    'A  P< P  M  a  N  b  O  O  O  c  c  c  c  Qv f',
    'A  A  P  M  a  N  b  O  c  c  c  R< R  R  @0 f',
    'S< S  P  M  av b< b  O  c  e  e  e  e  R  R  f',
    'P  P  P  M  q  q  q  O  cv \\  d  d> e  e  R  f',
    'M  M  M  M  q  #  q  O  m  m  m  m  m  e  e> fv',
    'M  o  o  o  o  #  q  O  m  j  j  j  m  p  p  p',
    'M  o  q  q  q  q  q  \\  m  j  m  j  m  p  #  p',
    'M  o  q  g< g  g  g  h^ m  j  m  j  m  p  k  p',
    'M  o  q  l  i  i> g  h  m  jv m  j  m  p  kv p',
    'M  o  q  l  l  l> @2 h  mv @1 m  m  m  n  n> p',
    'M  ov q  h  h  h  h  h  r  r  r  /  p< p  p  p',
    'M  M  q  q  q  q  q  q> rv s  s  s  s  s  s  s>',
  ],
  { revision: 1, core: 'j', bombs: ['i', 'y', 'A'] },
);

import { levelFromMap } from './levelMap';

/** Level 463 — World 5, normal level: portals, locks, bombs, generated from tools/level-plan.json (seed 56210, attempt 0), score 76 (Very hard). */
export default levelFromMap(
  463,
  [
    'z  z  z> L  L  L  B  B  A^ B  B> C  C  C  C> D^',
    'z  E^ F< F  G^ L  B  A  A  B  H  H  H  H> I^ D',
    'z  E  @0 F  G  L  B  B  B  B  H  H  H  J^ I  D',
    'z  E  E  F  G  L  K  K  K  K  K  K> H  J  I  D',
    'z  z  E  F  G  Lv S  S  S  J  J  J  J  J  I  D',
    'E  E  E  F  G  @1 S  @2 S  S  D  D  D  D  D  D',
    'F  F  F  F  G  G  G  M< M  S  D  N  N> @0 T  O^',
    'P^ Q^ R< R  R  R  X  M  M  Sv D  N  l  T< T  O',
    'P  Q  U^ W  W  W  X  M  D  D  D  N  l  l  l  l',
    'P  Q  U  W  V^ W  X  M  D  a  a  N  Y  Y  c  l',
    'P  Q  U  Wv V  W  Xv M  D  D  a  N  Y  Y> c  l',
    'Q  Q  U  U  U  U  h  M  b  a< a  N  N  N  c  l',
    'Q  e  e  e  e  e  h  M  b  b  b> g  g  N  cv l',
    'Q  e  f  f  f  e  h  k  k  k  k  d^ g  N  l  l',
    'Q  ev f  Q  fv h  h  k  d  d  d  d  gv N  l  s',
    'Q  Q  Q  Q  h< h  u  k  d  i  i  i  i> N  l  s',
    'j^ w  w  w  w  w  u  kv d  @1 N  N  N  N  lv s',
    'j  w  m< m  m  m  u  q  q  q  r  r  r  r  o  s',
    'j  w  n^ p  p  p  u  q  q  q  r  o< o  o  o  s',
    'j  w  n  p  t  pv u  y  @2 qv r  r  r  r  r> sv',
    'j  w  n  n  t  t> uv y  v  v  v  v> y  y  y  y',
    'j  w  w  w  w  w  w> y  y  y  y  y  y  x  x> yv',
  ],
  { revision: 1, curls: true, bombs: ['j', 'm', 'N'], locks: { r: 'W', H: 'f', M: 'l', N: 'o' } },
);

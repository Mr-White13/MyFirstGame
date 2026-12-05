import { levelFromMap } from './levelMap';

/** Level 308 — World 4, Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 30801, attempt 27), score 77 (Very hard). */
export default levelFromMap(
  308,
  [
    'u  u  u> v  v  v  v  v  v> w  w  w  w  w  w> x^',
    'u  y  y> v  z  z  z  z  z> w  A  A  A  A> B^ x',
    'u  y  C^ v  z  v  v  v  v  w  A  D< D  B  B  x',
    'y  y  C  v  v  v  E< E  v  w  w  w  B  B  w  x',
    'y  F  C  G  G  G  v  v  v  x  x  w  w  w  w  x',
    'y  Fv C  G  I  Gv H  H  H  H> x  x  x  x  x  x',
    'y  C  C  I< I  M  H  J< J  J  J  J  J  K^ L< L',
    'y  C  M< M  M  M  H  Q  Q  S  S  S  J  K  K  L',
    'y  y  y  P  P  P  H  Q  N^ S  N  S  J  J  L  L',
    'O  O> y  P  P  Pv H  Qv N  N  N  S  S  J  J  J',
    'y  y  y  P  P  H  H  T  T  T  R  R> S  S  S> J',
    'H  H  H  H  H  H  c  Tv T  T  R  J  J  J  J  J',
    'H  k  a< a  f  f  c  i  T  R  R  s  s  s  s  s',
    'H  k  b^ a  f  c< c  i  d^ d  e  e  e  e  e> s',
    'H  k  b  a  f  f> a  i  d  d  e  g  g  g  g> s',
    'H  k  b  a  a  a  a  i  d  d  e  e  e  e  h^ s',
    'H  k  b  b  b  i< i  i  d  d  h  h  h  h  h  s',
    'j^ k  k  k  k> p  p  p  p  p  h  q  q  q  s  s',
    'j  l  t  t  t  p  m  m  o  p  h  q  r  q  s  n',
    'j  l  t  l^ t  p  m  m> o  p  h  q  r  q  s  nv',
    'j  l  t  l  t  p  p  p  ov pv h  qv rv q  s  s>',
    'j  l  l  l  t  t  t  t  t  t> h  h  h  h  h  h',
  ],
  { revision: 1, curls: true, core: 'k' },
);

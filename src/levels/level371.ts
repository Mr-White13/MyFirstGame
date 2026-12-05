import { levelFromMap } from './levelMap';

/** Level 371 — World 4, Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 31401, attempt 17), score 77 (Very hard). */
export default levelFromMap(
  371,
  [
    'R  R  b  b  b  b  b  b  P  P  P  P  P  P  P  K^',
    'R  g  b  e  f  L  L  b  P  P  O  O  M< M  P  K',
    'R  g  b  e  f  a  L  b  N  N  N> O  O  O> Pv K',
    'R  g  Q^ e  f  a  Lv b  N  K  K  K  K  K  K  K',
    'Rv g  Q  e  f  a  a> b  b  b  b> c  c  c  c  c>',
    'g  g  Q  e  f  f  f  Q  Q  j  j  j  j  j  j  d^',
    'g  w  Q  e  e  e> fv Q  j  j  h  h  h  d  j  d',
    'gv w  Q  Q  Q  Q  Q  Q  j  h^ i< i  h  d  jv d',
    'w  w  k  k  k  k  k  k> j  h  h  h  h  d  d  d',
    'w  l^ k  o  o  o  o  o  j  j  j  j  j  j  v  m^',
    'w  l  k  o  n< n  n  p  p  p  p  p  p  r  v  m',
    'w  l  k  o  o  o  o> p  r  r  r  r  r  r  v  v',
    'w  l  k  k  p< p  p  p  r  q^ s  s  s  s  s  v',
    'w  A  A  A  A  A  x  x  rv q  q  q  q  q  sv v',
    'w  t^ u< u  t  A  H  x  x  x  x  x  x  D  v< v',
    'wv t  t  t  t  A  H  C  C  C  C  C  xv D  D  D',
    'y  y  y  y  y> A  H  C  z  z  z> C  B  B  B  D',
    'H  H  H  H  H  Av H  C  z  C  C  C  E  E  Bv D',
    'H  F  F  F  H  H  H  Cv z  z  z  z  z  E  E  D',
    'H  F  J  J  J  J  J  D< D  D  D  D  z  z  Ev D',
    'H  Fv J  G< G  G  G  J  J  J  J  D  D  D  D  D',
    'H  H> J  J  J  J  J  J  I  I> J  J  J  J  J  J>',
  ],
  { revision: 1, curls: true, core: 'j' },
);

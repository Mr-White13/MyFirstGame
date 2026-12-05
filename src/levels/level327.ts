import { levelFromMap } from './levelMap';

/** Level 327 — World 4, hard lock level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 34400, attempt 1), score 78 (Very hard). */
export default levelFromMap(
  327,
  [
    'v< v  v  v  v  v  w< w  w  w  w  w  x< x  x  x',
    'y  y  y  y  y> z  z  z  z> A^ B^ w  C  C> D^ x',
    'y  E< E  E  E  z  G  G  G  A  B  w  H  H  D  x',
    'y  F  F  F^ E  z  G  z  G  G^ B  w  H  D  D  x',
    'F  F  F  F  E  z  G  z  G  G  B  w  H  H  H> x',
    'I^ J< J  J  E  z  G  z  G  G  B  w  w  x  x  x',
    'I  K< K  J  E  z  z  z  L< L  L  M^ w  x  N< N',
    'I  I  I  J  E  E  E  E  E  O^ L  M  w  w  w  w',
    'P  P  P  J  P^ b  Q^ R^ O  O  L  M  c  c  c  w',
    'S  S> P  P  P  b  Q  R  R  R  L  M  c  T^ c  w',
    'S  U^ a< a  a  b  b  b  b> R  L  M  T  T  cv w',
    'S  U  d  d  a  a  a  a  a  R  L  M  M  M  M  M',
    'S  U  dv k  k  k  k  k  k  R  R  R  R  R  R  M',
    'S  U  U  U  U  e^ j  j  k  f  f  f  f  f  f> M',
    'g  g  g  g  g> e  j  h^ k  f  i  i  i  i  i  M',
    'e  e  e  e  e  e  j  h  k  f  i  M  M  M  iv M',
    'e  j< j  j  j  j  j  h  k  f  f  f  f  M  M  M',
    'e  m  m  h  h  h  h  h  k  k  k  k  k  k> l  l>',
    'e  m  o  h  q  q  q  s  s  m  m> l  l  l  l  n^',
    'e  m  o  o  o> p^ q  q> s  m  r^ n  n  n  n  n',
    'e  m  m  m  m  p  p  p  sv m  r  n  t  t  t  t>',
    'u  u  u  u> m  m  m  m  m  m  r  n  n  n  n  n',
  ],
  { revision: 1, tier: 'hard', curls: true, locks: { G: 'i', H: 'c', P: 'b', R: 'm' } },
);

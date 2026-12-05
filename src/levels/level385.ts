import { levelFromMap } from './levelMap';

/** Level 385 — World 4, one-life bomb level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 37501, attempt 5), score 76 (Very hard). */
export default levelFromMap(
  385,
  [
    'q< q  q  q  q  q  r  r  r  r  r  r> s  s  s  s>',
    'q  q  q  q  q  q  r  t< t  t  t  t  t  u^ v< v',
    'q  r  r  r  r  r  r  a  C  C  C  C  t  u  w^ v',
    'q  r  r  r  r  r  r  a  C  x  x  x> t  u  w  v',
    'q  y  y  y  y  y> z^ a  C  x  F  F  t  u  w  v',
    'q  y  A  A  A  A> z  a  C  x  F  D  t  u  w  v',
    'q  y  A  z  z  B^ z  a  Cv x  F  Dv t  u  w  w',
    'E^ y  A  z  B  B  z  a  a  x  F  F> t  x  x  x',
    'E  y  A  z  z  z  z  G^ a  x  x  x  x  x  H^ x',
    'E  y  J  J  J  J  J  G  a  I  I  I  I  I> H  x',
    'E  J< J  K< K  M  M  G  a  I  L  L  L> O  H  x',
    'E  M< M  M  M  M  G  G  a  N^ O< O  O  O  H  x',
    'E  E  E  E  E  E  G  a  a  N  N  N  N  N  H  x',
    'P^ l  G  G  G  G  G  av b< b  b  b  b  b  H  H',
    'P  l  d  d  d  d  d  d  c< c  c  e  e  e  e  H',
    'P  l  l  l  l  l  p  d  d  d  d> ev f  f> e  H',
    'P  P  P  P  j  l  p  p  i  g^ i  i  i  i  i  H',
    'o  m  m  m  j  l  l  p  i  g  i  h  h  h> iv H',
    'o  m  j^ m  j  k^ l  p  i  g  i  l  l  l> H  H',
    'o  mv j  j  j  k  l  p  i  i  i  l  H  H  H  n^',
    'o  o  o  o  o> k  l  p  p  p  p> l  H  n  n  n',
    'k  k  k  k  k  k  l  l  l  l  l  l  H  n  n  n',
  ],
  { revision: 1, lives: 1, curls: true, bombs: ['b', 'f', 'p', 'G'], armored: ['a', 'i', 'u'] },
);

import { levelFromMap } from './levelMap';

/** Level 418 — World 5, easy level: twins, generated from tools/level-plan.json (seed 51729, attempt 10), score 75 (Very hard). */
export default levelFromMap(
  418,
  [
    'n  l< l  l  l  l  l  m  m  m> w  w  w',
    'n  n  n  n  n> o  o> m  p^ q^ w  q  w',
    'o  o  o  o  o  o  r^ m  p  q  q  q  w',
    's  s  s  s  s  s> r  m  p  p  p  u  w',
    'r  r  t< t  t  t  r  m  u< u  u  u  w',
    'x  r  r  r  r  r  r  m  m  v  v  v> wv',
    'x  x  x> y  y  y> C  C  m  v  I  I  I',
    'x  x  z^ y  B  B  B  C  A^ v  H  H  I',
    'x  x  z  z  z  B< B  Cv A  v  H  D^ I',
    'J  J  J  J  E  E  E> A  A  v  H  D  I',
    'J  F^ A  J  E  G< G  A  v  v  H  H> Iv',
    'J  F  A  Jv E  E  G  A  f  K  K  K  K>',
    'F  F  A  A  A  A  A  A  f  K  k  k  k',
    'g  e  e  e  e  e  a  a> f  K  k  b^ k',
    'g  d  c  c> d^ ev a  i  f  K  k  b  k',
    'g  d  d  d  d  j  a  i  f  f> k  b  k',
    'gv h< h  h  h  j  a  i  i> k  k  b  k',
    'j< j  j  j  j  j  a  a  a  a  a  b  kv',
  ],
  { revision: 1, curls: true, twins: [['a', 'h'], ['e', 'y'], ['f', 'j']] },
);

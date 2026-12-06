import { levelFromMap } from './levelMap';

/** Level 426 — World 5, normal level: twins, core, generated from tools/level-plan.json (seed 52508, attempt 5), score 76 (Very hard). */
export default levelFromMap(
  426,
  [
    't< t  t  t  t  t  u< u  u  u  v< v  v  v  v  v',
    'w  w  w  w  w> t  y  y  x^ y  y  y  y  y  y> v',
    'w  z  z  z  z> t  y  x  x  y  A  A  A  A  A> v',
    'w  z  B  B> t  t  y  y  y  y  A  A  A  A  A  v',
    'z  z  B  C^ t  a  a  a  a  a  a  D^ v  A  A  v',
    'z  B  B  C  C  a  L  L  F  F  a  D  v  v  v  v',
    'E^ B  J  J  C  a  L  M  Fv F  a  D  G  G> H^ I^',
    'E  B  Jv E  C  a  L  M  a  a  a  D  G  K^ H  I',
    'E  B  E  E  C  a  Lv M  M  M  M> D  G  K  H  I',
    'E  E  E  C  C  a  a  a  a  a  D  D  G  K  H  I',
    'N^ C  C  C  e  e  R  R  R  a  D  O  O> K  K  I',
    'N  C  P< P  e  Q^ Rv Q  R  a  D  O  b  b  K  I',
    'N  S  S> P  e  Q  Q  Q  R  av D  O  b  K  K  b^',
    'N  S  P  P  e  D  D  D  D  D  D  O  b  b  b  b',
    'h  h  h  h  e  c< c  f  f  f  f  O  p  p  p  p',
    'h  d^ i  h  e  e  e> fv g  g  g  g> p  q  q  p',
    'h  d  i  hv i^ m  m  j  j  j  j  j  p  p  q  p',
    'd  d  i  i  i  o  m  jv k  k  k> j  l^ p  q  p',
    'd  s  s  s  s  o  m  m  m  m  m  m> l  p  q  p',
    'n^ s  r  r  s  o  o  o  o  o> l  l  l  p  q  pv',
    'n  s  n  r  s  s  s  s  s  s  l  p  p  p  q  q>',
    'n  n  n  r  r  r  r  r  r> s  s  s  s  s  s  s>',
  ],
  { revision: 1, curls: true, core: 'i', twins: [['e', 'w'], ['f', 'g'], ['h', 'D'], ['k', 'C']] },
);

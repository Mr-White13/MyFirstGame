import { levelFromMap } from './levelMap';

/** Level 454 — World 5, normal level: twins, mirrors, bombs, generated from tools/level-plan.json (seed 55301, attempt 12), score 77 (Very hard). */
export default levelFromMap(
  454,
  [
    't< t  t  t  t  t  u< u  u  u  u  u  v< v  v  v',
    'w< w  w  w  w  t  t  x^ y< y  y  u  v  v  v  v',
    'F  F  /  G  w  w  w  x  x  x  x  x  v  x  v  v',
    'z^ F  A^ G  #  B^ w  C  C  C  C  x  x  x  v  v',
    'z  F  A  G  #  B  w  w  w  #  C  C  C> \\  v  v',
    'z  F  A  G  G  G  G  G  w  #  D  D  D  D> v  v',
    'z  F  A  A  E  E  E> G  w  w  D  D  D  D  D  D',
    'z  F  F> A  E  I  I  G  G> w  H  H  H  H  H> D',
    'z  \\  A  A  E  E  I  I  I> w  H  J  J  J  J> D',
    'z  z  A  J  J  J  J  H  H  H  H  J  M  M  M  D',
    'K^ z  A  J  L  L^ J  J  J  J  J  J  Mv N  M  D',
    'K  z  A  J  L  L  a  a  a  a  N< N  N  N  M  O^',
    'K  A  A  J  S  S  S  S  j  a  Q  Q  Q  Q  M  O',
    'K  A  J  J  S  P  P> S  j  a  e  e  e  Qv M  O',
    'K  A  P  P  P  P  d  S  j  a  e  \\  b  b  M  O',
    'K  K  R< R  f  f  d  Sv j  av e  b< b  l  l  O',
    'c^ K  n  R  f  d< d  j  j  /  e  e  e> p  l  O',
    'c  n  n  R  fv i  i  j  g< g  g  h< h  p  l  O',
    'c  n  m  R  i< i  o  jv \\  k  g  k^ h  p  lv O',
    'c  n  mv R  R  R  o  o  s  k  k  k  h  p  O  O',
    'c  n  n> \\  c  R  r  ov s  s  s  h  h  pv O  q^',
    'c  c  c  c  c  R  r  r  r  r> s  s> q  q  q  q',
  ],
  { revision: 1, curls: true, bombs: ['f', 'j', 's'], twins: [['a', 'L'], ['d', 'q'], ['e', 'N'], ['h', 'p']] },
);

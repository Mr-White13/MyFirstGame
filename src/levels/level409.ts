import { levelFromMap } from './levelMap';

/** Level 409 — World 5, normal level: portals, mirrors, generated from tools/level-plan.json (seed 50804, attempt 15), score 75 (Very hard). */
export default levelFromMap(
  409,
  [
    'y  y  y^ z< z  z  z  A< A  A  A  A  A  B< B  B',
    'C^ y  y  D  D  D> G  G  G  G  G  G  A  @0 B  B',
    'C  a  D  D  /  G  G  \\  E  E> F^ G  A  A  A  A',
    'C  a  G< G  G  G  H< H  E  J  F  G  #  I^ @1 A',
    'C  a  O  O  T  T  T  H  E  Jv F  G  #  I  K^ A',
    'C  a  O  L^ T  @2 T  H  E  \\  F  M  M> I  K  A',
    'N^ a  Ov L  T  U  U  H  P^ F  F  M  R  I  K  A',
    'N  a  a  L  T  U  Q^ H  P  P  P  M  R  R^ K  A',
    'N  S^ a  L  T  U  Q  H  H  H  H  M  R  R  K  K',
    'N  S  a  T< T  U  Q  Q  Q  Q  H  M  M  M  M  K',
    'N  S  a  h  h  U  U  U  U  U> H  H  H  H  H  H',
    'N  S  a  i  h  V  V  V> X  X  X  W  W> X  X> H',
    'N  N  av i  h  V  b< b  X  @1 X  X  X  X  #  c^',
    'd^ N  N  i  h  V  e^ b  b  b  b  /  g  j  j  c',
    'd  @2 N  i  h  V  e  e  k  f< f  f  g  g^ j  c',
    'N  N  N  i  hv i^ p  e  k  m  m  f  g  g  jv c',
    's  s  /  i  i  i  p  e  k  k> m  l  l  l> c  c',
    's  p  p  p  p  p  p  e  m< m  m  l  n  n> c  c',
    's  p  o  q  o  o> v  v  v  v  v  l  n  w  x  x',
    's  pv o  qv o  t  t  r^ u  u  v  l  n  w  w  x',
    'sv /  o  o  o  \\  t  r  u  @0 v  l  n  n  w  x',
    't< t  t  t  t  t  t  u< u  v< v  w< w  w  w  xv',
  ],
  { revision: 1, curls: true },
);

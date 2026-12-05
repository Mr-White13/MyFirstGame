import { levelFromMap } from './levelMap';

/** Level 321 — World 4, Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 31100, attempt 5), score 77 (Very hard). */
export default levelFromMap(
  321,
  [
    'o  o  o  o  o  o  o  o  o> p  p> q  q  q> O  z',
    'o  r  r  r  r> s^ t^ p  p  p  q  q  u  u> O  z',
    'o  r  s  s  s  s  t  t  t  t  q  u  u  C  O  z',
    'o  r  s  A  A  A  A  A  A  t  q  u  v^ C  O  z',
    'w^ r  s  A  x^ y< y  x  A  t  q  u  v  C  O  zv',
    'w  s  s  A  x  x  x  x  A  A> q  u  v  C  O  O',
    'w  s  B< B  B  q  q  q  q  q  q  u  C< C  D^ O',
    'w  E  E> J  B  q  F^ G^ G  H  H> D  D  D  D  O',
    'w  E  I^ J  J^ q  F  G  G  H  j  D  j  j  j  O',
    'w  E  I  J  J  F  F  H  H  H  j  j  j  K^ j  O',
    'w  E  I  J  J  F  L^ H  M  M  M> N  N> K  j  O',
    'w  w  w  J  J  F  L  H  M  N  N  N  K  K  j  Ov',
    'P< P  w  Q  R  R  R  H  M  N  a  a  a  a> j  j',
    'U^ P  w  Q  R  Q^ R  R> M  N  a  T  T  T  T  j',
    'U  P  w  Q  Q  Q  M  M  M  N  a  T  S< S  Tv j',
    'U  V  V> W  W  W  W  W  W> N  a  a  a  a  a  j',
    'V  V  W  W  b  b  b  b  c^ N  N  N  N  N  i  j',
    'V  d^ e^ b< b  f< f  f  c  c  c  h  h  g  i  j',
    'V  d  e  m  m  m  m  m  m  g^ c  h  g  g  i  j',
    'V  d  e  m  k  k  k  k  m  g  h< h  g  i< i  jv',
    'V  d  e  m  k  m  m  k  m  g  g  g  g  l^ n  n',
    'V  d  d  m  m  m  k< k  mv l  l  l  l  l  n  nv',
  ],
  { revision: 1, curls: true, core: 'I' },
);

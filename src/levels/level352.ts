import { levelFromMap } from './levelMap';

/** Level 352 — World 4, bombs and armour level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 36802, attempt 11), score 78 (Very hard). */
export default levelFromMap(
  352,
  [
    'x  x> y  y  y> S  z  z  z  z> A  A  A  A  A> B^',
    'x  y  y  C  C> S  z  D  D  E  E  F  G  G  I  B',
    'x  S  S  S  S  S  D  D  Dv E  E> F  F> G  I  B',
    'x  S  K  K  K  H  H  H  H  H  H  G< G  G  I  B',
    'x  S  K  J  K  Hv M  M  M  M  H  H  H  I< I  B',
    'x  S  K  Jv Kv L< L  L  P  Mv j  j  U  U  U  B',
    'x  S  S  S  S  S  S  L  P  R  T  j  U  N^ U  O^',
    'V  V  V  W  W  W  S  L  Pv R  T  j  U  N  U  O',
    'V  Q< Q  W  b  b  S  L  R< R  T  j  U  N  U  O',
    'V  V  Q  W  b  S< S  T< T  T  T  j  N  N  U  O',
    'e  V  Q  W  b  i  j  j  j  j  j  j  U< U  U  O',
    'e  Vv Q  Wv b  i  j  j  a< a  a  O  O  O  O  O',
    'e  w  Q  b< b  i  j  j  g  g  a  O  c  c  c> d^',
    'ev w  Q  Q  Q  i  j  j  g  a  a  O  c  d  m  d',
    'w  w  f< f  Q  i  i  j  g  g  g> O  c  d  m  d',
    'w  h  h> f  n  n  iv jv k  k  k  k> c  d  m  d',
    'w  h  l^ f  n  p  p  q  k  o  c  c  c  d  mv d',
    'w  h  l  f  n  n> p  q  k  ov c  t  t  d  d  d',
    'w  h  h  f  f  f  p  q  k  k  c  r  t  t  t  t',
    'w  w  w  w  w  p< p  q  q> s  c  r  r  r  r> t',
    'u  u  u  u  w  s< s  s  s  s  c  t< t  t  t  t',
    'uv v< v  v  w  w  w  w  w  w> c  c  c  c  c  c',
  ],
  { revision: 1, curls: true, bombs: ['h', 'n', 'x', 'L'], armored: ['e', 'k', 'O'] },
);

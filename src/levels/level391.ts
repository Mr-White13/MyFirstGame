import { levelFromMap } from './levelMap';

/** Level 391 — World 4, Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 31800, attempt 1), score 77 (Very hard). */
export default levelFromMap(
  391,
  [
    'H  A  A  A  A  A  A  D  x  x  x  x  x  x  x> y^',
    'H  C  C  C  C  C  A  D  D  D  z  z  z> R  y  y',
    'H  C  F  F  F  C  A  A> u  D  z  B  B> R  R  R',
    'H  C  F  K  F  C  C  C> u  D  D  D  D> G  E^ R',
    'H  F< F  K  K  K  K  K  u  S  S  S  S  Gv E  R',
    'H  H  H  H  H> I^ J^ Kv u  S  Q  Q  S  N  E  R',
    'I  I  I  I  I  I  J  T  u  S  Q  M  S  N  E  R',
    'c  L^ J  J  J  J  J  T  u  S  Q  Mv S  N  N^ R',
    'c  L  O^ P  P  P  P> T  u  S  Q  Q> S  N  N  Rv',
    'c  L  O  O  O  O  O  T  u  Sv V  V  V  V  V  V',
    'c  L  L  L  L  L  L  Tv u  V  V  U  U  U  U> Vv',
    'c  c  c  c  c  d  d  d  u  u  W  W  W  W  W  W>',
    'a^ e  b< b  cv d  t  d  d> u  W  l  w  w  w  w',
    'a  e  e  e  e> d  t  t  f^ u  W  l  w  g  g> w',
    'a  j  h  h  h  h> i^ t  f  u  W  l  w  g  w  w',
    'a  jv h  k^ i  i  i  t  f  u  W  l  w  g  g  g',
    'a  h  h  k  n  n  n  t  f  u  u  l  w  w  w  w',
    'a  k  k  k  n  v  n  t  t  t  u  l  l  l  l> w',
    'm  m  m  m  m> v  n  n  n> t  u  u  u  u  o^ w',
    'm  v  v  v  v  v  p  p> q^ t  t  t  t  u  o  w',
    'm  v  r< r  r  r  p  q  q  s  s  s> tv uv o  w',
    'm  v  v> p  p  p  p  s  s  s  o  o  o  o  o  wv',
  ],
  { revision: 1, curls: true, core: 'I' },
);

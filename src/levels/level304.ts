import { levelFromMap } from './levelMap';

/** Level 304 — World 4, hard Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 30403, attempt 19), score 76 (Very hard). */
export default levelFromMap(
  304,
  [
    'U^ g  g  g  g  g  g  W  W  W  W  W  V< V  V  V',
    'U  g  W< W  W  W  W  W  d  d  d  W  W  W  a^ V',
    'U  g  g  b^ h  c< c  r  d  m  d  d  d> a  a  V',
    'U  U  g  b  h  e^ c  r  d  m  m  m  m  a  a  V',
    'f^ g< g  b  hv e  c  r  d  I  i^ j  m  a  a  k^',
    'f  f  f  b  b  b  r  r  d  I  i  j  m  a  a  k',
    'b  l  l  l  l> b  r  I  I  I  i  j  mv a  a  k',
    'b  b  b  b  b  b  r  I  i  i  i  jv k  k  k  k',
    'n< n  n  n  n  n  r  I  I  o  o  o  o> t  t  t',
    'p  p  p> q  q> n  r  r> I  s^ t  t  t  t  F  tv',
    'p  q  q  q  v  n  A  A  I  s  s  s  C  C  F  F',
    'u^ q  v< v  v  n  H  A  I  I  I  C  C  E  E  F',
    'u  u  n  n  n  n  H  A  w< w  I  C  D  D  E  F',
    'x^ u  n  y  R  R  H  A  Q  Q  I  C  D  D  E  F',
    'x  u  n  yv R  z^ H  A  A> Q  I  C  D  D  E  F',
    'u  u  n  n  R  z  H  B< B  Q  I  Cv Dv E< E  Fv',
    'G^ J  J  n  R  z  Hv O  O  Q  I  I> T  T  T  T',
    'G  J  n  n  R  R  R  R  O  Q  Q  Q  Q  Q  Q  T',
    'G  J  J  J  J  J  J> R  O  M  M  M  M  M  Q  T',
    'G  K  K  K  K  K> R  R  O  M  L  L  L> Mv Q  T',
    'G  G  N< N  N  N  R  O< O  M  L  P  P  P> Qv T',
    'N  N  N  N  N  N  R  R> L  L  L  S  S  S  S> Tv',
  ],
  { revision: 1, tier: 'hard', curls: true, core: 'l' },
);

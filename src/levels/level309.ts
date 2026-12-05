import { levelFromMap } from './levelMap';

/** Level 309 — World 4, Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 30908, attempt 21), score 75 (Very hard). */
export default levelFromMap(
  309,
  [
    'P  R  R  R  R  K  K  K> R  R  R  R  R  R  L^ M^',
    'P  N^ a  a  R  R  R  R  R  O< O  O  O  R  L  M',
    'P  N  a  a  a  P  P> L  L  L  L  L  L  R  L  M',
    'P  N  N  N  a  P  Q^ L  b  b  b  b  L  Rv L  M',
    'P  a< a  a  a  P  Q  L  bv j  j  b  L  L  L  M',
    'P  P  P  P  P  P  Q  L  f  c^ j  j  j  j  d^ M',
    'e  e> Q  Q  Q  Q  Q  L  f  c  c  c  f^ j  d  M',
    'g  g> Q  h  h  h  h  h> f  f  f  f  f  j  d  d',
    'g  Q  Q  h  v  v  v  i  i  i  i  i  i  j  j> d',
    'g  Q  k< k  k  k  v  v  v  v  v  v  iv s  s  d',
    'g  Q  Q  Q  Q  k  k  k  k  l  l> v  m  m> s  d',
    'g  g  g  n< n  n  u  u  k  v  v  v  m  s  s  d',
    'o^ q  q  q  q  n  n  u  k  v  p  p> m  s  d  d',
    'o  qv D  D  D  r^ n  u  k  v  p  m  m  s  s> t^',
    'o  o  o  o  D  r  n  uv k  vv p  p  p  p  p  t',
    'D  D  D  D  D  r  n  r  k  k  k  k  k  w  w> t',
    'D  x  x> E  I  r  r  r  y  y  y  y> k  w  t  t',
    'D  x  C  E  I  y  y  y  y  B  k  k  k  w  w  z^',
    'D  x  C  E  I  A< A  A  A  B  B  B  B  B  B> z',
    'D  x  Cv E  I  I  J  J  A  B  B  z  z  z  z  z',
    'Dv x  x  E  E> I  J  F  F> B  B  G  G  G  G> H^',
    'I< I  I  I  I  I  J  J  J  J  J  J> H  H  H  H',
  ],
  { revision: 1, curls: true, core: 'g' },
);

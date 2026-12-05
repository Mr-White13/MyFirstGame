import { levelFromMap } from './levelMap';

/** Level 355 — World 4, one-life bomb level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 36500, attempt 8), score 74 (Very hard). */
export default levelFromMap(
  355,
  [
    'j< j  j  j  j  j  j  k^ l< l  l  l  l',
    'm  m> u  u  u  u  j  k  n  n> o  o> p^',
    'm  q^ u  t  t  u  j  k  k  k  o  r^ p',
    'm  q  s< s  tv uv j  o  o  k  o  r  p',
    'm  q  v^ s  w  w  w  w> o  o  o  r  p',
    'm  q  v  s  w  r  r  r  r  r  x^ r  p',
    'm  q  v  s  w  r  w  w  w  r  x  r  p',
    'y^ q  s  s  w  w  w  z^ w  r  r  r  p',
    'y  G  G  G  G  G  G  z  z  z  z  z  p',
    'y  G  A^ H  H  H  G  G  G  G  G  z  p',
    'y  G  A  H  E  I  B< B  C^ D^ G  z  p',
    'G  G  A  H  Ev I  F^ B  C  D  G  z  z',
    'G  A  A  H  H  I  F  B  C  D  G  G> z',
    'c  c  c  c  Hv I  F  B  C  D  D  D  D',
    'b  b  b  c  d  Iv F  F  C  i  i  i  i',
    'g  g  b  c  d  d  a^ F  C  C  C  C  i',
    'g  b< b  cv h  dv a  a  a  e^ f^ C  i',
    'g  g  g  g> h  h  h> e  e  e  f  f  iv',
  ],
  { revision: 1, lives: 1, bombs: ['t', 'G', 'I'], armored: ['h', 'o'] },
);

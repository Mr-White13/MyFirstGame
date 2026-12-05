import { levelFromMap } from './levelMap';

/** Level 366 — World 4, mixed level: a Core Arrow behind locks and armour, full board, long arrows, generated from tools/level-plan.json (seed 39100, attempt 27), score 77 (Very hard). */
export default levelFromMap(
  366,
  [
    'q  q  q  q  q  q> r  r  r  r> s  s  s  s  s  s>',
    'q  t^ r  r  r  r  r  s  s  s  s  E  E  E  E  E',
    'q  t  t  t  t  t  t  u^ v< v  v  E  w^ A  A  w',
    'q  y  x  x  x> y^ t  u  z  z> v  E  w  w  Av w',
    'q  y  y  y  y  y  t  u  v  v  v  E  B^ w  w  w',
    'q  C^ t  t  t  t  t  u  u  u  D^ Ev B  B  B  B',
    'q  C  t  F< F  F  F  F  F  u  D  I  I  I  I  B',
    'C  C  t  t  t  t  t  t  F  u  D  I  G  G> I  B',
    'C  H< H  H  H  H  H  t  F  u  D  Iv J< J  J  B',
    'C  C  K< K  K  K  H  t  F  u  D  D  D  D  J  B',
    'L^ M^ N  N  N  K  H  t  F  u  u  u  u  a  a  a',
    'L  M  Nv O^ N  K  H  H  H  H  H  d  u  a  P  a',
    'L  M  M  O  N  K  K  K  K  K  K  d  P^ a  P  a',
    'L  L  M  O  c  c  c  c  c  c  K  d  P  av P  a',
    'b^ L  M  O  c  K  K  K  K  K  K  d  P  P  P  a',
    'b  L  M  O  cv K  f  f  f  f  f  d  d  d  d  d>',
    'b  L  M  O  O  O  f  e< e  e  fv p  p  p  p  p',
    'b  L  M  M  M  M  M  k  k  k  k  k  k  g< g  p',
    'h^ L  k  k  k  k  k  k  l  l  l  l  k  i  g  p',
    'h  h  k  m  m  m  m  m  m  g  g  l  k  iv g  p',
    'j^ h  kv m  n  n  n  n  m  g  l< l  k  g  g  p',
    'j  h  m< m  nv o< o  n  m  g  g  g  g  g  p< p',
  ],
  { revision: 1, core: 'I', armored: ['d', 'g'], locks: { D: 'l', K: 'p', u: 'f' } },
);

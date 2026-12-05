import { levelFromMap } from './levelMap';

/** Level 351 — World 4, mixed level: a Core Arrow behind locks, full board, long arrows, generated from tools/level-plan.json (seed 38300, attempt 15), score 77 (Very hard). */
export default levelFromMap(
  351,
  [
    't^ t  t  t  t  t  u< u  u  v  v  v  v> E  E  P',
    't  t  L  L  L  w< w  w  u  v  v  x< x  x  E  P',
    't  t  L  y< y  z  z> w  A^ .  B^ G  H  x  E  P',
    't  t  L  F  y  z  w  w  A  B  B  G  H  x  E  P',
    't  t  L  F  y  z  w  C^ A  A  G  G  H  D^ Ev P',
    't  t  L  Fv y  w  w  C  G< G  G  H< H  D  P  P',
    'L  L  L  y  y  w  J  C  I^ D  D  D  D  D  P  S',
    'L  N  N  N  N  w  J  C  I  R  R  R  R  R  P  S',
    'L  M  M  M  N  w  Jv C  I  K  K  K> e  R  P  S',
    'Lv M  b  Mv Nv w  w  C  I  K  K  Q  e  R  P  S',
    'b  b  b  O< O  O  C  C  I  Q  Q  Q  e  R  Pv S',
    'b  g  g  g  g  O  C  I  I  Qv a  a  e  R  R> Sv',
    'b  g  c  c  g  O  C  O  O  d  a  a  e  i  i  o',
    'b  g  c  c  g  O  C  C  O  d  a  av e  e  i  o',
    'b  g  c  c  g  O  O  O  O  d  a  d  d  e  i  o',
    'bv g  c  c> g  g  g  h  h  d  d  d  dv ev i  o',
    'f  f  f  f  f  f> g  g> h  h  h  h  h  h> iv o',
    'f  j  j> f  f  k^ s  s  s  s  s  o  o  o  o  o',
    'f  j  .  f  f  k  n  n  n  n  s  o  p  l  l  l',
    'f  j  j  f  f  k  n  r  r  r  s  o  p  p  q  lv',
    'f  m^ j  f  f  k  n  n  n> r  s  o  o> pv q  q>',
    'f  m  j  f  f  k  k  r< r  r  s  s  s  s  s  s>',
  ],
  { revision: 1, curls: true, core: 'F', locks: { P: 'C', R: 'I', S: 'G' } },
);

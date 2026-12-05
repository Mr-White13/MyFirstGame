import { levelFromMap } from './levelMap';

/** Level 344 — World 4, hard bomb level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 36400, attempt 4), score 74 (Very hard). */
export default levelFromMap(
  344,
  [
    'p  p> u  u  u  u  q^ r  r  r  r  r  r> A  A  s^',
    'p  t  t  t  t  u  q  r  s  C  C  w  w  w  A  s',
    'p  p  p  p  tv uv q  r  s  v  C  z  z  w  A  s',
    'D  D  D  D  D  D  q  r  s  vv C  z  w< w  A  s',
    'D  x^ y< y  q  D  q  r  s  s  C  z  z  z> Av s',
    'D  x  B^ y  q  D  q  q  q  s  C  C  C> s  s  s',
    'D  x  B  y  q  Dv E  E> q  s  s  s  s  s  H  H',
    'x  x  F^ y  q  E  E  q  q  M  M  M  M  M  M  H',
    'J  F  F  y  q  q  q  q  N  N  N  N  N  N  M  H',
    'J  F  y  y  m  m  m  m  N  h  h  h  h  N  M  H',
    'J  F  y  F  e  G  G> m  N  O  O  O  h  M  M  Hv',
    'J  F  F  F  e  G  I^ m  N  O  L  O  h  M  c  c',
    'Jv K^ F  F  e  G  I  m  N  L< L  O  h  M  M> c',
    'K  K  F  F  e  G  I  m  N  N  N> Ov h  h  h  c',
    'K  a  a  a  e  G  I  m  m  m  m  m  g  j  h  c',
    'a  a  e  e  e  G  I  l  l  l  l  m  g  j  h  c',
    'a  i  e  a  a> I  I  l  b  b> l  m  g  j  h  cv',
    'a  i  e  a  k  I  d^ l  b  f  l  m  g  j  h  o',
    'a  i  ev a  k  I  d  l  b  fv l  m  gv j  hv o',
    'a  i  i> a  k  I  d  l  b  l  l  m  m  j  j> o',
    'a  a  a  a  kv I  d  lv n  n  n  n  m  m  m> o',
    'I  I  I  I  I  I  d  d  d  d  d  n  n  n  n> ov',
  ],
  { revision: 1, tier: 'hard', curls: true, bombs: ['a', 'l', 't', 'x'], armored: ['b', 'h', 'n'] },
);

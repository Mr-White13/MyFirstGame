import { levelFromMap } from './levelMap';

/** Level 388 — World 4, bombs and armour level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 37700, attempt 20), score 76 (Very hard). */
export default levelFromMap(
  388,
  [
    't  t> B  B  B  B  u  u  u> x  x  x  C  C  C  H',
    't  v^ y  y  y  B  u  z  z  z  z  x  C  w^ C  H',
    't  v  y  v  G  B  z  z  A  J  z  xv C  w  C  H',
    't  v  yv v  G  B  zv A< A  J  J  J  C  w  w  H',
    't  v  v  v  G  B  B  B  B  B  B> J  C  C  C> H',
    't  t  t  G  G  D  D  D  D> M  M  J  E  E> F^ H',
    'D  G< G  G  D  D  K  N  a  a  M  J  E  F  F  Hv',
    'D  D  D  D  D  I^ K  N  a  L  M  J  F  F  Q  Q',
    'I  I  I  I  I  I  K  N  a  L  M  J  J  J  J> Q',
    'I  S  K< K  K  K  K  N  a  Lv M  M  M  M  M> Q',
    'I  S  N< N  N  N  N  N  a  o  o  o  o  o  P  Q',
    'I  S  O< O  O  O  O  a  a  o  R  P< P  P  P  Qv',
    'I  S  S  S  S  S  S  a  a  o  R  R  R  R  R  R>',
    'I  I  I  I  I  I  S  S> av o  o  b  b  b  b  b',
    'd  d  d  d  d  I  I  I  I  I  o  bv c  c  c> b',
    'dv e  e  e> d  d  d  d  d  d  o  o  o  o  o  o',
    'm  m  m  m  m  m  f  f  f  j  j  j  j  j  j  o',
    'p  h  h  h  h  m  f  j  fv j  l  l  g< g  j  o',
    'p  h  k  q  hv m  f  j  j  j  l  i  i> g  jv o',
    'p  h  kv q  r  m  f  n  n  n  l  l  l  l  l> o',
    'p  h  h  q  r  mv n< n  s  n  n  n  n  n  n  ov',
    'pv q< q  q  r  r  r  r> s  s  s  s  s  s  s  s>',
  ],
  { revision: 1, curls: true, bombs: ['b', 'i', 'H', 'I'], armored: ['o', 'J', 'M'] },
);

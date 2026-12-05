import { levelFromMap } from './levelMap';

/** Level 361 — World 4, mixed level: locks and armour, full board, long arrows, generated from tools/level-plan.json (seed 38900, attempt 3), score 80 (Very hard). */
export default levelFromMap(
  361,
  [
    'A^ B< B  B  B  B  B  I  I  C< C  C  C  C  C  Y',
    'A  D  D  D  D  D> B  I  E^ F^ G  G  G> J  C  Y',
    'A  B  B  B  B  B  B  I  E  F  G  H  H> J  C  Y',
    'A  B  I< I  I  I  I  I  E  F  J< J  J  J  C  Y',
    'A  B  B  B  B  B  B  K^ E  F  F  F  F  N  C  Y',
    'A  A  K  K  K  K  K  K  E  O  Q  Q  F  N  Y  Y',
    'L^ A  K  M^ N< N  E  E  E  O  O> Q  F  N  Y  P^',
    'L  A  K  M  M  N  N  N  N  N  Q< Q  F  N  Y  P',
    'A  A  K  K  M  R^ S^ R  T^ N  N  N  N  N  Y  P',
    'A  U  U> K  M  R  S  R  T  V^ .  V  V  V  Y  P',
    'A  U  W< W  M  R  R  R  T  V  V  V  X^ V  Y  Y>',
    'A  U  U  W  M  A  Z< Z  T  b  a  a> X  X  X  X',
    'A  W  W  W  M  A  e  Z  T  bv a  c^ d< d  d  X',
    'A  A  A  A  A  A  ev Z  T  T  a  c  c  a  d  X',
    'k  k  f^ w  w  w  w  w  w  w  a  a  a  a  g^ X',
    'h^ k  f  w  o  o  o  o  o  i< i  j^ g  g  g  X',
    'h  kv f  w  w  l< l  l  o  p  i  j  m  m  m  m>',
    'h  v  f  f  w  n  n> l  ov pv i  j  m  y  y  q^',
    'h  v  w  w  w  l  l  l  u  u  r^ j  m  m  y  q',
    'h  v  w  s^ t< t  t  t  u< u  r  j  j  m  y  q',
    'h  vv wv s  s  s  x< x  x  x  r  r  j  y< y  q',
    'h  z  z  z  z  z  z  z  z  z> j  j  j  q  q  q',
  ],
  { revision: 1, curls: true, armored: ['c', 'D', 'E'], locks: { R: 'w', T: 'z', m: 'j' } },
);

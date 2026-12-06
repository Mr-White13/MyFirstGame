import { levelFromMap } from './levelMap';

/** Level 494 — World 5, normal level: twins, locks, armor, generated from tools/level-plan.json (seed 59312, attempt 5), score 76 (Very hard). */
export default levelFromMap(
  494,
  [
    'U  H  H  w  w  w  w  w  w> x  x  x  x  x  x> y^',
    'U  H  w  w  z  z  z  z  z> A  A  A> B  B> C^ y',
    'U  H  w  D  D> J  J  J  J  A  E  E> B  C  C  y',
    'U  H  w  D  F< F  G< G  J  A  E  A  B  C  y  y',
    'U  Hv w  D  D  F  I^ G  Jv A  A  A  B  C  y  K^',
    'U  U  U  U  U  F  I  I  B  B  B  B  B  C  y  K',
    'N  L  L  L> U  U  U  U  B  M  M  M  M  M> y  K',
    'N  N  N  N  N  N> b  U  B  M  O^ Q  Q  Q  Q  K',
    'T  T  T  T  T  T  b  U  M  M  O  O  P  P> Qv K',
    'R  R  a  a  a  T  b  U  M  P  P  P  P  K  K  K',
    'c  Rv a  i  a  T  b  U  M  M  M  K  K  K  S  S>',
    'c  c  a  i  a  Tv b  U  U  U> M  M  M  M  M  V^',
    'a  c  a  i  a  a> b  b  b> V  V  V  V  V  V  V',
    'a  cv a  i  d  d  d  d> V  V  h  h  h  h  h  h',
    'a  a  a  i  d  e  e> l  V  f^ h  g  g  g  g> hv',
    'p  p  i< i  d  e  n  l  V  f  h  h  s  s  s  s',
    'p  j  j  j  j> e  n  l  V  V  V  V  s  o  o  s',
    'p  j  k< k  q  e  n  l  l  l> r  V  s  m^ o  s',
    'p  j  j  k  q  e  nv e  e  e  r  V  V  m  o  s',
    'p  k  k  k  q  e  e  e  t  t  r  m  m  m  ov s',
    'pv q< q  q  q  t  t  t  t  r< r  u  u  s< s  s',
    't< t  t  t  t  t  u< u  u  u  u  u  v< v  v  v',
  ],
  { revision: 1, armored: ['p', 't', 'P'], twins: [['a', 'w'], ['k', 'E'], ['H', 'L'], ['O', 'R']], locks: { b: 'j', d: 'e', i: 'J', z: 'T' } },
);

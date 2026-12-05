import { levelFromMap } from './levelMap';

/** Level 322 — World 4, walls and mirrors level, full board around walls and mirrors, long arrows, generated from tools/level-plan.json (seed 32906, attempt 10), score 76 (Very hard). */
export default levelFromMap(
  322,
  [
    'y< y  y  y  y  y  z< z  z  z  z  z  z  D  A< A',
    'E  E  E  B< B  y  \\  C< C  C  C  D< D  D  /  A',
    'Ev I  I  I  B  y  y  y  J  J  C  /  .  A  A  A',
    'L  L  L  I  B  F^ H  H  J  C  C  G^ H  H> A  A',
    'L  M  M  Iv B  F  F  H  J  J  J> G  H  A  A  A',
    'L  M  B  B  B  K< K  H  G  G  G  G  H  A  A  A',
    'Lv Mv B  R  R  /  K  H  H  H  H  H  H  /  T  T',
    'V  V  V  V  R  R  K  K  N^ O^ P  P  P  P  P> T',
    'V  Q< Q  V  V  Rv #  O  N  O  S^ d  X  X  l  Tv',
    'V  W  Q  Q  V  V  V  O  O  O  S  d  X  U^ l  l',
    'Vv W  W> Q  /  S  S  S  S  S  S  d  X  U  X^ l',
    'a  a  a  a  a> S  c  c  b^ m  m  d  X  X  X  l',
    'i  i  i  i  e  S  cv S  b  m  d< d  h  h  h  l',
    'i  e< e  e  e  S  S  S  b  m  f  f  f> g^ hv l',
    'i  i  i> q  b  b  b  b  b  m  f  j  j> g  l  l',
    'k  k  p  q  m  m  m  m  m  m  \\  j  g  g  l  x',
    'k  k> p  q  m  r  n  j  j  j  j  j  g  /  lv x',
    't  /  p  q  mv r  n  n  n  n  n  n> g  o^ u  x',
    't  t  pv q  q> r  r  r  r  r  r> g  g  o  u  x',
    'v  t  s< s  s  s  s  #  u  u  o  g  #  o  u  x',
    'v  tv u< u  u  u  u  u  u  u  o  o  o  o  u  x',
    'vv w< w  w  w  w  w  u  u  u  u  u  u  u  u  xv',
  ],
  { revision: 1, curls: true },
);

import { levelFromMap } from './levelMap';

/** Level 473 — World 5, hard level: portals, mirrors, locks, bombs, generated from tools/level-plan.json (seed 57203, attempt 16), score 77 (Very hard). */
export default levelFromMap(
  473,
  [
    'B  B  G  G  z  z  z  z  z  z  N  N  N  N  N  N',
    'E  B  @0 G  G  y< y  y  y  zv A^ C  I  I  I  N',
    'E  B  B  B> G  G  G  G  G  G  A  C  C  C> I  N',
    'E  D  D  D  D  D> L  L  L  G  A  A  A  A  I  N',
    'Ev J  J  F  F  F  L  F^ L  Gv @1 H  H  H> Iv N',
    'J  J  Jv #  #  F  F  F  L  H  H  H  N  N  N  N',
    'K< K  b  b  b  b  b  b  Lv \\  M  M> N  @2 N  N>',
    'X  K  K  K  K  O^ #  b  b  T  T  T  N  N  N  P^',
    'X  U  U  U  a  O  Q< Q  b  T  S  T  T  T  T  P',
    'X  R< R  U  a  O  V  Q  b  T  S  S  S  S> Tv P',
    'X  d  R  Uv a  O  Vv Q  b  T  W  W> \\  P  P  P',
    'Xv d  R  R  av O  Q  Q  bv T  W  g  g  c  \\  c^',
    'd  d  f  f  f  O  \\  T  T  T  W  g  h  c  c  c',
    'd  d  d> f  f  O  T  T  e  e> W  g  h  h  c  c',
    'j  j  j  fv /  O  O  \\  e  W  W  g  g> h  h> i^',
    'j  @0 j  j  j  j  j  j  e  n  n  n  n  n  n  i',
    'jv m  m  k< k  k  k  /  l  l  l  l  l  @1 n  i',
    's  m  o  o  o  p  v  v  v  v  v  v  l  l> n  i',
    's  mv o  p  p  p  v  u  u  r  w  v  i  n< n  i',
    's  o< o  pv t  q  q  q> u  rv w  v  i  i  i  i',
    's  s  s  s> tv q  x  x  uv x  w  v  v  v> @2 w^',
    'q  q  q  q  q  q  xv x  x  x  w  w  w  w  w  w',
  ],
  { revision: 1, tier: 'hard', curls: true, bombs: ['l', 'z', 'C'], locks: { z: 'D', G: 'L', I: 'W', S: 'b' } },
);

import { levelFromMap } from './levelMap';

/** Level 419 — World 5, hard level: portals, core, locks, generated from tools/level-plan.json (seed 51802, attempt 10), score 77 (Very hard). */
export default levelFromMap(
  419,
  [
    'w< w  w  w  w  w  w  x< x  x  x  x  x  y  y  y>',
    'z^ A< A  A  A  @0 w  F  F  F  F  F  x  y  U  U',
    'z  z  z  z  A  A  w  F  B  B  B> F  x  U  U  L',
    'C^ D^ J  J  E^ A  w  F  F> x  x  x  x  U  G^ L',
    'C  D  H^ J  E  A  w  x  x  x  I  I> @1 U  G  L',
    'C  D  H  J  E  A  w  w  w  w  w  w  U  U  G  L',
    'C  D  H  J  E  A  Q  Q  Q  T  T  w  U  G  G  L',
    'J^ D  D  J  E  A  A  A  Q  T  K^ @2 U  G  L< L',
    'J  J  J  J  E  E  a  a  Q  T  K  M^ U  G  N  N>',
    'O^ V  V  P< P  E  P  a  Qv T  M  M  U  G  N  R^',
    'O  V  S^ @1 P  P  P  a  G  Tv @0 U< U  G  N  R',
    'O  V  S  V^ O  O  a< a  G  G  G  G  G  G  N  N',
    'O  V  S  V  O  b^ c  c  c> f  i  i  i  i  d^ N',
    'O  V  V  V  O  b  c  e< e  f  f  f  f> i  d  N',
    'O  O  O  O  O  b  b  b  e  h  g< g  h^ iv d  N',
    'j^ k< k  l< l  l  l  k  e  h  h  h  h  d  d  N',
    'j  m^ k  k  k  k  k  k  e  n  n> N  N  N  N  N',
    'j  m  m  m  m  m  m  m  e  n  o^ n  n  p  p> q^',
    'j  r^ @2 s  s  s  s> m  e  n  o  o  n  p  t^ q',
    'j  r  r  s  u  u  u  m  m  n  n  n  n  p  t  q',
    'j  j  r  s  uv v  u  v  v  v  v  v  v> p  t  q',
    'j  j  r  s  s  v  v  v  t  t  t  t  t  t  t  q',
  ],
  { revision: 1, tier: 'hard', curls: true, core: 'T', locks: { a: 'h', n: 't', E: 'i', P: 'v' } },
);

import { levelFromMap } from './levelMap';

/** Level 346 — World 4, mixed level: locks and bombs, full board, long arrows, generated from tools/level-plan.json (seed 38100, attempt 6), score 71 (Very hard). */
export default levelFromMap(
  346,
  [
    'j  G< G  G  G  h  H  H  H  H  H  H> a^',
    'j  b  b  g  b^ h  H  c  c  c  c  c> a',
    'j  b  d^ g  b  h  H  c  H  e< e  e  a',
    'j  b  d  g  b  h  H  H  H  f  f> e  a',
    'j  b  d  g  b  h  a  a  e  e  e  e  a',
    'j  b  g< g  b  h  h> a  a  a  a  a  a',
    'j  b  b  b  b  q  q  q  q  q  q  p  i^',
    'jv k  k  k  k> q  l^ m  n^ o^ q  pv i',
    'q  q  q  q  q  q  l  m  n  o  q  q> i',
    's  s  s  s  l  l  l  m  n  o  o  v  i',
    's  r< r  s  m  m  m  m  n  n  n  v  i',
    'sv D  r  s  m  w  t< t  m^ u^ v< v  i',
    'D  D  r  s  m  w  w  w> m  u  u  u  u',
    'D  x< x  s  m  m  m  m  m  x  x  x  u',
    'D  D  x  s  x  x  x  x  x  x  y  y> u',
    'B  D  x  x  x  z^ A< A  A  y  y  C  u',
    'Bv D  E  E  E  z  F  F  A  y  C< C  u',
    'D< D  Ev z  z  z  F  F  F  F  F  F> u',
  ],
  { revision: 1, curls: true, bombs: ['l', 'F'], locks: { E: 'u', r: 'm', x: 'F' } },
);

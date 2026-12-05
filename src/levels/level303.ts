import { levelFromMap } from './levelMap';

/** Level 303 — World 4, Core Arrow level, full board, long arrows, spiral and hook arrows, generated from tools/level-plan.json (seed 30300, attempt 15), score 72 (Very hard). */
export default levelFromMap(
  303,
  [
    'l  l  l  i< i  i  j  j  j  j  j  j> k^',
    'lv m  m  m  m> i  j  n  n  n  n> k  k',
    't  r  r  r  o< o  o  n  p  p  p> k  q^',
    't  rv s  s  s  s> o  n  n  n  n  k  q',
    't  t  t  t  t> u  u  u> v  v> n  k  q',
    'u  u  u  u  u  u  v  v  v  k  k  k  q',
    'u  A  A  A  w  v  v  x  x  q  q  q  q',
    'u  A  w< w  w  v  x< x  y^ q  D  D  z^',
    'A< A  B^ E  E  v  v  C^ y  q  Dv G  z',
    'H  b  B  Ev F< F  F  C  y  q  G< G  z',
    'H  b  B  H  H  H> C  C  y  q  z  z  z',
    'H  b  B  H  a  a  a> y  y  q  q  q  q',
    'H  b  B  H  a  y  y  y  h  h  h  h  h',
    'H  b  b> H  a  y  c  c> h  f  f  g  h',
    'H  H  H  H  a  y  c  h  h  e  f  g  h',
    'd  d  d  d  a  y  e  e  e  e  f  g  h',
    'dv a  a  a  a  y  ev f< f  f  f  g  h',
    'y  y  y  y  y  y  g< g  g  g  g  g  hv',
  ],
  { revision: 1, core: 'f' },
);

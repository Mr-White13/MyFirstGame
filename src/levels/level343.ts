import { levelFromMap } from './levelMap';

/** Level 343 — World 4, bombs and armour level, full board, long arrows, bomb arrows that clear their neighbours and armoured arrows, generated from tools/level-plan.json (seed 36300, attempt 1), score 72 (Very hard). */
export default levelFromMap(
  343,
  [
    'o  f  f  f> m  m  m  g  g  g  g  g  g>',
    'o  f  h  h  h  h> m  g  i  i  i  i> j^',
    'o  f  h  k  k  k> m  g  g  g  g  g  j',
    'o  f  h  k  l< l  m  m  m> n  n> g  j',
    'o  f  h  h  h  h  h  h  n  n  g  g  j',
    'o  o  o  o  o  o  o> h  n  j  j  j  j',
    'v  p  p  p> q^ r^ h  h  n  n  n  n  n',
    'v  p  x  q  q  r  s^ t< t  t  t  t  n',
    'v  p  x  q  r  r  s  s  s  s  u  t  u^',
    'v  p  x  v^ r  w^ y  y  y  s  u  t  u',
    'v  x< x  v  r  w  y  B  y  s  u  t  u',
    'v  v  v  v  r  w  w  B  yv s  u  u  u',
    'd  z  z  z  z  z> w  B  .  s  A  A  A>',
    'd  E  A  A  A  A  A  B  B  B> A  C^ D^',
    'd  E  A  E^ a  a> A  A  A  A  A  C  D',
    'd  E  E  E  a  e  e  C  b< b  C  C  D',
    'd  a  a  a  a  c^ e  C  C  C  C  D  D',
    'd  d> c  c  c  c  e  e  e  e  e  e  e>',
  ],
  { revision: 1, bombs: ['q', 't', 'w'], armored: ['f', 'm'] },
);

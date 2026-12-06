import { levelFromMap } from './levelMap';

/** Level 427 — World 5, hard level: twins, portals, mirrors, generated from tools/level-plan.json (seed 52605, attempt 4), score 77 (Very hard). */
export default levelFromMap(
  427,
  [
    'x  v< v  v  v  x  x  x  x  x  w  w> x^ y  y> z^',
    'x  x  x  x  x  x  A  A  A> x  x  x  x  y  z  z',
    'L  L  L  L  B< B  A  C< C  @0 D  D> E^ y  z  F^',
    'L  N  N  N  N  B  G  G  G> H^ D  E  E  y  y  F',
    'L  N  .  I  I> B  G  J^ K^ H  H  H  H  K  y  F',
    'Lv N  S  I  B  B  J  J  K  K  K  K  K  K  y  F',
    'N  N  S  I  B  M^ J  M  M  M  M  M  M  #  y  F',
    'Nv \\  S  I  B  M  M  M  @1 O< O  O  M  #  F  F',
    'U  U  S  I  B  B  B  B  I  I  I  I  M  #  F  P^',
    'U  U  S  I  I  I  I  I  I  Q^ R^ I  I  R  F  P',
    'U  U  Sv #  #  Q  Q  Q  Q  Q  R  R  R  R  /  P',
    'U  U  U  U  U  a  a  a  a  a  a  /  T  T  T> P',
    'Uv \\  f  f  f  a  g  g  h  h  a  a^ T  k  @0 P',
    'd  d  f  e  \\  b  b> g  h  c^ a  a  T  k  m  m',
    'dv f  f  e  e  e  e> g  h  c  a  a  T  k  \\  m',
    'f< f  g< g  g  g  g  g  h  h> a  a  T  k  k  m',
    'j  j  j  j  i< i  i  i  j  j  j> k^ T  T  k  m',
    'l  l> @2 j  j  j  i  i  j  k  k  k  k  k  k  mv',
    'l  q  q  n  n  j  i  i  j  k  k  k  k  t  t  t',
    'l  q  n< n  @1 j  j  j  j  o< o  p^ t  t  u  u',
    'l  q  q> l  r  r  r> \\  s  s> o  p  tv @2 uv u',
    'l  l  l  l  r  s  s  s  s  o  o  p  p  p  p  p',
  ],
  { revision: 1, tier: 'hard', curls: true, twins: [['o', 'v'], ['A', 'B'], ['G', 'J'], ['H', 'M']] },
);

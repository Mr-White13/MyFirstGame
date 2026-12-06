import { levelFromMap } from './levelMap';

/** Level 443 — World 5, normal level: portals, mirrors, bombs, generated from tools/level-plan.json (seed 54212, attempt 9), score 76 (Very hard). */
export default levelFromMap(
  443,
  [
    'y^ z< z  y  y  y  y  A< A  A  B< B  C  C  C  C>',
    'y  /  z  y  L  L  y  R  R  A  A  B  C  D< D  E^',
    'y  y  z  y  I  L  #  R  B  B  B  B  @0 G  D  E',
    'F^ y  y  y  I  L  M  R  B  G< G  G  G  G  D  E',
    'F  @1 H< H  Iv L  M  R  B  J  J  J> E  E  E  E',
    'F  K  K^ H  L< L  Mv R  \\  J  N< N  E  O^ P^ Q^',
    'F  K  K  H  R< R  R  R  S  S  S> N  E  O  P  Q',
    'F  K  K  H  F  T^ c  S  S  #  N  N  \\  O  Q  Q',
    'F  F  F  F  F  T  c  V  V  V  V  V  V  O  O  O',
    'l  U< U  U  @2 T  c  V  W  W  W  W  V  V  V  V',
    'l  l  l  l  l  T  c  Vv Wv X< X  a^ b< b  b  V',
    'e  e  e  \\  l  T  cv f  f  f  X  a  a  a  d^ V',
    'ev g  e  e  l  T  T  fv @0 f  X  X  X  a  d  V',
    'x  g  g> e  l  h^ T  h  f  f  m  m  X  d  d  V',
    'x  i< i  j^ l  h  h  h  f  t  m  m  /  V  V  V',
    'x  k  k> j  lv \\  j  j  f  t  m  m  m^ V  n< n',
    'x  k  @1 j  j  j  j  j  f  t  m  m  m  V  V  n',
    'x  k  j  j  j  j  j  j  f  t  m  u  o^ n  n  n',
    'x  x  j  p^ q< q  r< r  s^ tv @2 u  o  o  o  o',
    'w  x  j  p  r  r  .  r  s  u< u  u  /  v< v  o',
    'wv x  j  p  p  r  r  r  s  s  s  o  o  o  o  o',
    'x< x  j  j  p  p  p  p  p  p  s  s  s  s  s  s',
  ],
  { revision: 1, curls: true, bombs: ['h', 'm', 'G'] },
);

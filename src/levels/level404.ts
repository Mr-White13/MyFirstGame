import { levelFromMap } from './levelMap';

/** Level 404 — World 5, hard level: portals, mirrors, generated from tools/level-plan.json (seed 50312, attempt 16), score 76 (Very hard). */
export default levelFromMap(
  404,
  [
    'y  I  I  I  y  y  y  y  y> z  z> A  A  A  A> B^',
    'y  I  C^ I  y  D< D  D  D  z  @0 A  H  H  B  B',
    'y  I  C  I  y  #  M  M  M  z  z  E^ #  H  /  F^',
    'y  I  C  I  y  #  N  G^ M  E  E  E  #  H  H> F',
    'y  I  @1 Iv y  #  N  G  M  M  M  L  L  L  @2 F',
    'y  y  y  y  y  a  N  G  G  J^ M  L  K< K  L^ F',
    'e  e  e  e  e  a  N  /  G  J  Mv L  L  L  L  F',
    'P  P  P  P  e  a  N  N> G  J  O  O  O> W  F  F',
    'T  T  S  Pv e  a  J  G  G  J  O  Q^ W  W  F  R^',
    'T  S< S  /  e  a  J  J  J  J  Q  Q  W  /  F  R',
    'T  T  T  T> e  a  a  a  a  a  a  W  W  X  F  F',
    'e  e  e  e  e  V  /  U< U  V^ a  Wv X< X  a^ F',
    'e  o  o  o  f  V  V  V  V  V  a  a  a  a  a  F',
    'e  o  h  o  f  b  b  b  b> d  c  c  c  c  c> F',
    'e  o  h  o  f  b  @0 i  /  d  d  d  d  d  d> F',
    'ev o  h  f< f  i  i  i  g< g  g  g  l  @1 F  F',
    'o  o  h  h  h> iv n  n  n  n  k  l  l  r  F  j^',
    'o  m  m  m  m  q  n  k< k  k  k  lv r  r  F  j',
    'o  u  p  p  mv q  n  n  n> s  s  s  r  t  t  j',
    'ov u  p  pv \\  q  q  q> @2 j  j  s  r  r> t  j',
    'u  u  p  v  w  w  w  w  w  x  j  sv t< t  t  j',
    'uv v< v  v  wv x< x  x  x  x  j  j  j  j  j  j',
  ],
  { revision: 1, tier: 'hard', curls: true },
);

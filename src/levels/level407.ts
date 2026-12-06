import { levelFromMap } from './levelMap';

/** Level 407 — World 5, hard level: portals, core (second pass: looser depth, score and CI floors), generated from tools/level-plan.json (seed 100708, attempt 3), score 77 (Very hard). */
export default levelFromMap(
  407,
  [
    'x^ y< y  y  y  y  y  y  y  z< z  z  z  z  z  E',
    'x  A^ B  B> C  C  C  C> @0 D  D  D  D  D> z  Ev',
    'x  A  B  F< F  F  I  I  G^ D  H  H  H  H> z  z',
    'x  A  B  @1 B  F  I  G  G  D  D  D  D  D  D  z',
    'x  A  B  B  B  F  I  I  I  I  I> J^ z  z  z  z',
    'x  x  x  x  x  x  K< K  K  K  K  J  z  J  J  Q',
    'M  M  L  L> M^ x  N  N  N  N> K  J  z  z  J  Q',
    'O^ M  M  M  M  x  N  P  P> K  K  J  J  J  J  Q',
    'O  O  O  O  O  x  N  P  @2 V  V  V  V  V  V  Qv',
    'R  R  R  R> O  S^ N  P  V  V  T  T> U  U> V  V>',
    'R  W  W> a^ O  S  N  P  V  U  U  U  U  j  j  j',
    'b^ W  o  a  O  S  N  P  V  j  j  j  j  j  c^ j',
    'b  W  o  a  O  S  P  P  e  e  e  e  c  c  c  j',
    'b  W  o  O  O  S  S  d  d  d  d> e  e  e  e> j',
    'b  f^ o  O  r  r  S  d  i  i  i  @0 g  g> h^ j',
    'b  f  o  O  O  r  d  d  iv g  g  g  g  h  h  jv',
    'f  f  o  k^ l^ r  d  p  p  p  m< m  w  w  w  w',
    'f  n^ ov k  l  r  d  p  d  p  p  w  w  t  t  w',
    'f  n  @2 k  l  r  d  d  d  v  pv w  @1 q^ t  w',
    'f  n  l  l  l  rv s< s  s  v  q  w  w  q  t  w',
    'f  n  n  f  f  f  f  f  s  v  q  q  q  q  tv w',
    'f  f  f  f  u< u  u  u  u  v  v  v  v  v  v> wv',
  ],
  { revision: 1, tier: 'hard', core: 'a' },
);

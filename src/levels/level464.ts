import { levelFromMap } from './levelMap';

/** Level 464 — World 5, hard level: twins, core, mirrors (second pass: looser depth, score and CI floors), generated from tools/level-plan.json (seed 106411, attempt 17), score 75 (Very hard). */
export default levelFromMap(
  464,
  [
    'F  F  F  F  F  F  q  q  q> r  r> s  s  s  s> t^',
    'u  u  u  u  u> F  q  q  q  r  v^ s  r  r  r  t',
    'w^ x< x  x  F  F  y< y  q  r  v  v  v  z^ r  t',
    'w  w  w  w  F  A  A> y  q  r  z  z  z  z  r  t',
    'B  B  B^ w  F  A  C^ y  q  r  z  D< D  r  r  t',
    'B  B  B  w  F  A  C  y  q  r  r  r  r  r  t  t',
    'B  B  B  w  F  A  A  q  q  /  t  t  t  t  t  E^',
    'B  B  B  w  F  F  F> q  q  q  t  G  G> /  H^ E',
    'B  w  w  w  q  q  q  q  q  q  t  G  H  H  H  E',
    'w  w  #  P  \\  I< I  I  \\  J^ t  G  H  K^ K  E',
    'c  c  c  P  a  a  L^ I  I  J  t  G  H  K  K  E',
    'c  N  c  P  a  L  L  M^ J  J  t  G  H  H  H  H',
    'c  N  c  P  a  a  N^ M  J  G  G  G  J  J  J  J',
    'c  N  c  P  \\  a  N  M  J  J  J  J  J  #  O^ J',
    'c  N  P< P  a< a  N  M  M  b< b  b  b  b  O  J',
    'cv N  N  N  N  N  N  e  e  e  e  d  d> b  O  J',
    'o  o  k  k  k  i  i  ev f< f  f  d  O  b  O  J',
    'o  g^ k  /  k  h^ i  i  i  i  i> d  O  b  O  J',
    'o  g  j< j  kv h  h  h  h  h  d  d  O  b  O  O',
    'o  g  g  j  j  m  m  m  /  h  O  O  O  b  l^ O',
    'o  m< m  m  m  m  n  n  n> h  O  l  l  l  l  O',
    'ov p  p  p  p  p> n  h  h  h  O  O  O  O  O  O',
  ],
  { revision: 1, tier: 'hard', curls: true, core: 'b', twins: [['a', 'O'], ['d', 'l'], ['j', 'K'], ['I', 'L']] },
);

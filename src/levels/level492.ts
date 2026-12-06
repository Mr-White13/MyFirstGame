import { levelFromMap } from './levelMap';

/** Level 492 — World 5, normal level: portals, locks, bombs, armor, generated from tools/level-plan.json (seed 59100, attempt 9), score 75 (Very hard). */
export default levelFromMap(
  492,
  [
    'q< q  r^ s< s  s  s  s  s  s  u  t  t  t  t> u^',
    'q  q  r  r  C  C  C  C  C  s  u  t  y  y  v^ u',
    'w^ @0 x^ r  C  A  A  A  C  u  u  t  t  y  v  u',
    'w  w  x  r  C  A  C  C  C  u  y< y  y  y  v  u',
    'z^ w  w  @1 C  A  A  A  A> u  u  v  v  v  v  u',
    'z  B< B  B  C  C  C  C  C  C> u  u  u  u  u  u',
    'z  z  D^ B  B  B  B  B  K  K  K  K  K  @2 E< E',
    'F^ z  D  G< G  G  D  B  K  I  I  I  K  K  K  E',
    'F  z  D  D  D  D  D  B  B  L  H^ I  I> J^ K  E',
    'F  z  k  k  k  k  k  k  B  L  H  H  J  J  K  E',
    'z  z  k  B  B  B  B  B  B  L  M  H  J  @1 Kv E',
    'z  .  k  B  L  L  L  L  L  L  M  H  J  E  E  E',
    'z  .  k  B  Lv P  P  P  M< M  M  N^ J  E  p  O^',
    'z  z  k  B  P< P  a< a  a  a  a  N  J  E  p  O',
    'b^ z  k  k  k  k  k  k  l  l  a  N  N  E  p  O',
    'b  z  c< c  c  c  c  k  l  d  d  d> N  E  p  O',
    'b  z  e^ f< f  f  c  k  l  d  h  g^ E  E  p  O',
    'b  z  e  e  e  e  @2 k  l  d  h  g  g  p  p  O',
    'b  z  z  z  z  z  z  k  l  d  h  h> g  p  O  O',
    'i^ @0 j< j  n  k< k  k  lv d  d  d  g  p  O  m^',
    'i  n< n  n  n  i  o  o  o  o  o> d  g  pv O  m',
    'i  i  i  i  i  i  o  O  O  O  O  O  O  O  O  m',
  ],
  { revision: 1, curls: true, bombs: ['k', 'A', 'J'], armored: ['i', 'D', 'F'], locks: { u: 'M', v: 'p', y: 'J', A: 'K' } },
);

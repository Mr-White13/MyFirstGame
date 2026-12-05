import { levelFromMap } from './levelMap';

/** Level 337 — World 4, locks and keys level, full board, long arrows, padlocked arrows freed by their keys, generated from tools/level-plan.json (seed 34902, attempt 4), score 75 (Very hard). */
export default levelFromMap(
  337,
  [
    'w  t< t  t  t  u  u> E  E  E  E  E  E  D  D  v^',
    'w  w  w  w  t  u  E  E  w^ x< x  x  E  .  D  v',
    'y^ z< z  w  t  u  u  t  w  C  A^ x  E  D  D  v',
    'y  B^ z  w  t  t  t  t  w  C  A  A  E  D  v  v',
    'y  B  z  w  w  w  w  w  w  C  C> A  E  D  D> E^',
    'y  B  z  z  z  z  z  z  F  F  F> A  E  E  E  E',
    'y  B  G< G  G  G  G  z  F  H< H  A  A  A  A  A',
    'y  B  z  z  z  z  G  z  I< I  I  I  I  I  J^ A',
    'B  B  K  K  K> z  G  z  L^ M  M  M  M> I  J  A',
    'K  K  K  N  N> z  z  z  L  O  O  O  O> I  A  A',
    'K  a  a  a  a  a  P< P  L  L  L  L  L  e  e  e',
    'K  a  b  b  b  S  S  P  Q< Q  Q  Q  L  e  R^ e',
    'K  a  b  S^ b  b  S  P  e  e  e  e  e  e  R  R',
    'K  av bv S  S  S  S  P  e  f  d  d  d  d  d  d',
    'K  K  K  c  c  c  c  P  e  f  d  d  d  d  d  d',
    'c^ l  c  c  P  P  P  P  e  f  d  d  d  d  d  d>',
    'c  l  c  e< e  e  e  e  e  fv h  h  h  h  h  h',
    'c  l  c  g^ h< h  h  h  h  h  h  i< i  j< j  h',
    'c  l  c  g  m  m  m  m  m  m  k  k  i  k^ j  h',
    'c  lv c  g  mv r  n  n  n> m  o^ k  k  k  j  h',
    'c  c  c  g  g  r  n  p< p  m  o  o  o  o  j  h',
    'q< q  q  q  r< r  n  n  n  m  s  s  s  s  s> h',
  ],
  { revision: 1, curls: true, locks: { C: 'h', d: 'm', r: 'e' } },
);

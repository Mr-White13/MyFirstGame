import { levelFromMap } from './levelMap';

/**
 * Level 401 — hand-designed: the first level with portals (World 5). `a`
 * looks free, but its way runs into portal @0, out of the other @0 and into
 * `b`; `i` goes the other way through the same pair, up into `c`. Clear `e`
 * and `f`, then `b`, and `a` flies through.
 */
export default levelFromMap(
  401,
  [
    '.  c  c  c> .  .  .',
    'a  a  a> @0 .  d^ .',
    'j  j  j  j> .  d  .',
    'e  e  e  e  e> .  .',
    'k  k  k  k> b^ .  f^',
    '.  @0 b  b  b  .  f',
    'g^ i^ l  l  l  l> f',
    'g  i  h  h  h  h> .',
  ],
  { revision: 1 },
);

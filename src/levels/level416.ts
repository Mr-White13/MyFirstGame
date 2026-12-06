import { levelFromMap } from './levelMap';

/**
 * Level 416 — hand-designed: the first level with twins (World 5). `a` is
 * free, but its twin `b` waits for `c`, which waits for `k`: tapping `a`
 * first costs a life. `h` is free too, but its twin `e` waits for `b`.
 * Clear `k`, then `c`, then one tap sends `a` and `b` off together.
 */
export default levelFromMap(
  416,
  [
    'a  a  a  a> .  .  .',
    '.  d  d  d  d> .  .',
    'b  b  b> c  c  c  .',
    'e^ .  .  .  .  cv .',
    'e  h  h  h  h> .  .',
    'e  .  .  k  k  k  k>',
    'i  i  i> .  j  .  .',
    'l  l  l  l> jv .  .',
  ],
  { revision: 1, twins: [['a', 'b'], ['e', 'h']] },
);

import { levelFromMap } from './levelMap';

/**
 * Level 301 — hand-designed: the first Core Arrow level. The core `k` points
 * right into `b` and `d`, and both wait for `c`: three clears free the core,
 * and the core takes the other eleven arrows with it. `n` sits next to the
 * core but doesn't block it, and the left side is decoys only.
 */
export default levelFromMap(
  301,
  [
    'e< e  e  .  .  .  .',
    'f^ .  j^ .  c  c  c>',
    'f  .  j  .  n^ .  .',
    'f  .  j  .  n  b^ .',
    'g< .  k  k> .  b  d^',
    '.  .  p< p  p  b  d',
    'h^ .  l< l  l  .  d',
    'h  .  .  .  .  o  o>',
    'h  i< i  i  m< m  m',
  ],
  { revision: 1, core: 'k' },
);

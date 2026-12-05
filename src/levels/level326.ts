import { levelFromMap } from './levelMap';

/**
 * Level 326 — hand-designed: the first level with locks and keys. `c` has a
 * clear way out but is locked by `k`, which waits for `d`; `g` sits behind
 * the locked `c`. `e` is locked by `f`, which waits for `k`: clearing `d`
 * opens the way to both padlocks.
 */
export default levelFromMap(
  326,
  [
    '.  .  .  .  h  h  h>',
    'c  c  c> .  .  .  .',
    '.  .  g^ .  .  i^ .',
    '.  .  g  d  .  i  .',
    'k  k  k> d  .  .  .',
    '.  .  .  dv .  .  .',
    'f^ .  .  .  .  .  .',
    'f  .  .  .  e  e  e>',
    'f  .  .  .  j  j  j>',
  ],
  { revision: 1, locks: { c: 'k', e: 'f' } },
);

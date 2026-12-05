import { levelFromMap } from './levelMap';

/**
 * Level 341 — hand-designed: the first level with bombs and armour. The
 * bomb `k` is free; when it leaves it destroys `c` (blocked by `d`), `d` and
 * `e` (blocked by `f`) in one go. `a` and `g` are armoured: two taps each.
 */
export default levelFromMap(
  341,
  [
    'a  a  a> .  .  .  .',
    '.  .  .  .  .  .  h',
    '.  .  .  .  .  .  hv',
    'c  c  c  c> d^ .  .',
    '.  .  k  k  k> .  .',
    'f  e< e  e  .  .  .',
    'fv .  .  .  .  .  .',
    '.  .  .  g  g  g> .',
    '.  i  i  i> .  .  .',
  ],
  { revision: 1, bombs: ['k'], armored: ['a', 'g'] },
);

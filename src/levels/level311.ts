import { levelFromMap } from './levelMap';

/**
 * Level 311 — hand-designed: the first level with walls and mirrors. `a`
 * points right into the `/` mirror, which turns it up into `b`; `c` points
 * right into the `\` mirror, which turns it down into `d`. So both wait for
 * an arrow that is not on their straight line. The wall bar in the middle
 * never moves.
 */
export default levelFromMap(
  311,
  [
    '.  .  b< b  b  .  .',
    '.  .  .  .  .  .  .',
    'a  a> .  /  .  .  .',
    'h^ .  .  .  e  e> i^',
    'h  .  #  #  #  .  i',
    'h  l  l> .  .  .  i',
    'c  c> .  \\  .  .  .',
    'k  .  .  .  .  .  .',
    'kv .  d  d  d> .  .',
  ],
  { revision: 1 },
);

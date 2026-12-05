import type { LevelData } from '../core/types';
import { LEVELS } from './index';

/** World 4: Levels 301–400. */
export const WORLD4 = LEVELS.slice(300, 400);

export type Mechanic = 'core' | 'mirrors' | 'locks' | 'bombs';

/** The World 4 mechanics a level uses (bombs and armour count as one). */
export function mechanicsOf(l: LevelData): Mechanic[] {
  const out: Mechanic[] = [];
  if (l.arrows.some((a) => a.core)) out.push('core');
  if ((l.fixtures?.length ?? 0) > 0) out.push('mirrors');
  if (l.arrows.some((a) => a.lockedBy !== undefined)) out.push('locks');
  if (l.arrows.some((a) => a.bomb || a.armored)) out.push('bombs');
  return out;
}

/** A World 4 level's family: its one mechanic, or `mixed` when it combines several. */
export function familyOf(l: LevelData): Mechanic | 'mixed' {
  const m = mechanicsOf(l);
  return m.length === 1 ? m[0] : 'mixed';
}

/** The levels of one family, in play order. */
export function family(name: Mechanic | 'mixed'): LevelData[] {
  return WORLD4.filter((l) => familyOf(l) === name);
}

/** Position of a level in its chapter of 20 (1..20). */
export const slotOf = (l: LevelData): number => ((l.id - 1) % 20) + 1;

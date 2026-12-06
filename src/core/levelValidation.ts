import { cellKey, directionBetween, headOf } from './Arrow';
import { Grid } from './Grid';
import { exitRay } from './PathChecker';
import { findSolution } from './solver';
import { STARTING_LIVES, type LevelData } from './types';

/** Throws a descriptive error if the level is malformed or cannot be solved. */
export function validateLevel(level: LevelData): void {
  const ids = new Set<string>();
  const grid = new Grid(level.rows, level.cols, level.fixtures);
  if (level.lives !== undefined && !(Number.isInteger(level.lives) && level.lives >= 1 && level.lives <= STARTING_LIVES)) {
    throw new Error(`Level ${level.id}: lives must be a whole number from 1 to ${STARTING_LIVES}`);
  }

  for (const arrow of level.arrows) {
    if (ids.has(arrow.id)) throw new Error(`Duplicate arrow id "${arrow.id}"`);
    ids.add(arrow.id);
    if (arrow.cells.length === 0) throw new Error(`Arrow "${arrow.id}" has no cells`);

    // The body must be a simple chain of orthogonally adjacent cells.
    const own = new Set(arrow.cells.map(cellKey));
    if (own.size !== arrow.cells.length) throw new Error(`Arrow "${arrow.id}" crosses itself`);
    for (let i = 1; i < arrow.cells.length; i++) {
      if (directionBetween(arrow.cells[i - 1], arrow.cells[i]) === null) {
        throw new Error(`Arrow "${arrow.id}" has non-adjacent cells at index ${i}`);
      }
    }

    // The head must point the way the body is travelling, otherwise the exit
    // animation (body following the head) would fold back on itself.
    if (arrow.cells.length > 1) {
      const lastSegment = directionBetween(arrow.cells[arrow.cells.length - 2], headOf(arrow));
      if (lastSegment !== arrow.direction) {
        throw new Error(`Arrow "${arrow.id}" points ${arrow.direction} but its body ends going ${lastSegment}`);
      }
    }

    // Its own exit line must not run back through its body.
    if (exitRay(headOf(arrow), arrow.direction, level.rows, level.cols, (c) => grid.fixtureAt(c)).some((c) => own.has(cellKey(c)))) {
      throw new Error(`Arrow "${arrow.id}" points into its own body`);
    }

    grid.place(arrow); // throws on overlap or out-of-bounds cells
  }

  for (const arrow of level.arrows) {
    if (arrow.lockedBy === undefined) continue;
    if (arrow.lockedBy === arrow.id) throw new Error(`Arrow "${arrow.id}" is locked by itself`);
    if (!ids.has(arrow.lockedBy)) throw new Error(`Arrow "${arrow.id}" is locked by a missing key "${arrow.lockedBy}"`);
    // One glyph per arrow: a key is never locked itself (it would need both markers).
    if (level.arrows.some((a) => a.id === arrow.lockedBy && a.lockedBy !== undefined)) throw new Error(`Key "${arrow.lockedBy}" is locked itself`);
  }

  // Portals come in pairs that name each other.
  for (const f of level.fixtures ?? []) {
    if (f.kind !== 'portal') continue;
    const other = grid.fixtureAt(f.to);
    if (cellKey(f.to) === cellKey(f.cell) || other?.kind !== 'portal' || cellKey(other.to) !== cellKey(f.cell)) {
      throw new Error(`Level ${level.id}: the portal at ${cellKey(f.cell)} has no matching portal at ${cellKey(f.to)}`);
    }
  }

  // Twins name each other and carry no other marker.
  const keys = new Set(level.arrows.flatMap((a) => (a.lockedBy === undefined ? [] : [a.lockedBy])));
  for (const arrow of level.arrows) {
    if (arrow.twin === undefined) continue;
    const twin = level.arrows.find((a) => a.id === arrow.twin);
    if (arrow.twin === arrow.id || !twin || twin.twin !== arrow.id) throw new Error(`Arrow "${arrow.id}" has no matching twin "${arrow.twin}"`);
    if (arrow.core || arrow.bomb || arrow.armored || arrow.lockedBy !== undefined || keys.has(arrow.id)) {
      throw new Error(`Twin "${arrow.id}" can't also be a core, bomb, armoured, locked or a key`);
    }
  }

  if (level.arrows.filter((a) => a.core).length > 1) {
    throw new Error(`Level ${level.id}: more than one Core Arrow`);
  }

  if (findSolution(level) === null) {
    throw new Error(`Level ${level.id} is not solvable`);
  }
}

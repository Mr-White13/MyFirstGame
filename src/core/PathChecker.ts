import { headOf, step } from './Arrow';
import type { Grid } from './Grid';
import { WALL_BLOCKER, type ArrowData, type Cell, type Direction, type Fixture, type MirrorSlope } from './types';

export interface PathCheck {
  readonly clear: boolean;
  /** Free cells in front of the head, in travel order, up to the edge or the blocker. */
  readonly path: readonly Cell[];
  /** The arrow in the way, or WALL_BLOCKER when the way out ends at a wall (or circles between mirrors). */
  readonly blockerId?: string;
  /** A twin's way out when both are clear (they leave together); absent otherwise. */
  readonly twinPath?: readonly Cell[];
}

/** Looks up the wall or mirror on a cell (none on a board without fixtures). */
export type FixtureLookup = (cell: Cell) => Fixture | undefined;

const NO_FIXTURES: FixtureLookup = () => undefined;

const REFLECT: Readonly<Record<MirrorSlope, Readonly<Record<Direction, Direction>>>> = {
  '/': { right: 'up', up: 'right', left: 'down', down: 'left' },
  '\\': { right: 'down', down: 'right', left: 'up', up: 'left' },
};

/** The direction an arrow travelling `direction` leaves a mirror of this slope. */
export function reflect(slope: MirrorSlope, direction: Direction): Direction {
  return REFLECT[slope][direction];
}

export interface ExitTurn {
  readonly cell: Cell;
  readonly direction: Direction;
  /** A portal: the cell of the twin portal the arrow comes out of. */
  readonly to?: Cell;
}

export interface ExitTrace {
  /** The board cells the head travels through on its way out, nearest first (mirror cells included, a wall's cell not). */
  readonly cells: readonly Cell[];
  /**
   * Where the way out turns: each mirror passed, with the direction it is
   * left in, and each portal entered (`to`: the portal it comes out of,
   * still travelling `direction`).
   */
  readonly turns: readonly ExitTurn[];
  /** The direction it finally travels in (off the board, or into the wall). */
  readonly direction: Direction;
  /** `edge`: it leaves the board. `wall`: it ends at a wall. `loop`: mirrors send it round forever. */
  readonly end: 'edge' | 'wall' | 'loop';
}

/**
 * The way out of an arrow whose head is at `head`, travelling `direction`,
 * whatever arrows stand on it: straight on to the board edge, turned by
 * every mirror it meets, carried from portal to portal, stopped by a wall.
 */
export function traceExit(head: Cell, direction: Direction, rows: number, cols: number, fixtureAt: FixtureLookup = NO_FIXTURES): ExitTrace {
  const cells: Cell[] = [];
  const turns: ExitTurn[] = [];
  const seen = new Set<string>();
  let dir = direction;
  for (let c = step(head, dir); c.row >= 0 && c.row < rows && c.col >= 0 && c.col < cols; c = step(c, dir)) {
    const fixture = fixtureAt(c);
    if (fixture?.kind === 'wall') return { cells, turns, direction: dir, end: 'wall' };
    cells.push(c);
    if (fixture?.kind === 'mirror') {
      const key = `${c.row},${c.col},${dir}`;
      if (seen.has(key)) return { cells, turns, direction: dir, end: 'loop' };
      seen.add(key);
      dir = reflect(fixture.slope, dir);
      turns.push({ cell: c, direction: dir });
    } else if (fixture?.kind === 'portal') {
      const key = `${c.row},${c.col},${dir}`;
      if (seen.has(key)) return { cells, turns, direction: dir, end: 'loop' };
      seen.add(key);
      turns.push({ cell: c, direction: dir, to: fixture.to });
      cells.push(fixture.to);
      c = fixture.to;
    }
  }
  return { cells, turns, direction: dir, end: 'edge' };
}

/**
 * The board cells in front of `head` along its way out (see traceExit),
 * nearest first, whatever stands on them: the line an arrow with that head
 * travels along. Without fixtures, a straight line to the edge.
 */
export function exitRay(head: Cell, direction: Direction, rows: number, cols: number, fixtureAt?: FixtureLookup): Cell[] {
  return [...traceExit(head, direction, rows, cols, fixtureAt).cells];
}

/**
 * Walks from the arrow's head along its way out (turned by mirrors, carried
 * by portals). Only the head's way matters: the body slides along cells the
 * arrow already owns, so it can never be blocked on its own. A locked arrow
 * whose key is still on the board is blocked by the key before it moves at
 * all. A twin leaves with its twin, so both ways must be clear (each may
 * cross the other's cells); when the twin's way is blocked, its blocker
 * blocks this arrow too.
 */
export function checkExitPath(grid: Grid, arrow: ArrowData): PathCheck {
  if (arrow.lockedBy !== undefined && grid.has(arrow.lockedBy)) return { clear: false, path: [], blockerId: arrow.lockedBy };
  const twin = arrow.twin === undefined ? undefined : grid.arrow(arrow.twin);
  const own = walkExit(grid, arrow, twin?.id);
  if (!twin || !own.clear) return own;
  const other = walkExit(grid, twin, arrow.id);
  return other.clear ? { clear: true, path: own.path, twinPath: other.path } : { clear: false, path: own.path, blockerId: other.blockerId };
}

function walkExit(grid: Grid, arrow: ArrowData, ignore: string | undefined): PathCheck {
  const trace = traceExit(headOf(arrow), arrow.direction, grid.rows, grid.cols, (c) => grid.fixtureAt(c));
  const path: Cell[] = [];
  for (const cell of trace.cells) {
    const occupant = grid.occupantAt(cell);
    if (occupant !== undefined && occupant !== arrow.id && occupant !== ignore) {
      return { clear: false, path, blockerId: occupant };
    }
    path.push(cell);
  }
  return trace.end === 'edge' ? { clear: true, path } : { clear: false, path, blockerId: WALL_BLOCKER };
}

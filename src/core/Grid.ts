import { cellKey } from './Arrow';
import type { ArrowData, Cell, Fixture } from './types';

/** Tracks which arrow (if any) occupies each cell of the board, and the board's fixed walls, mirrors and portals. */
export class Grid {
  private readonly occupancy = new Map<string, string>();
  private readonly fixed = new Map<string, Fixture>();
  /** Ids of the arrows on the board (a locked arrow asks whether its key is still here). */
  private readonly placed = new Map<string, ArrowData>();

  constructor(
    readonly rows: number,
    readonly cols: number,
    fixtures: readonly Fixture[] = [],
  ) {
    for (const f of fixtures) {
      if (!this.inBounds(f.cell)) throw new Error(`A ${f.kind} is outside the board at ${cellKey(f.cell)}`);
      if (f.kind === 'portal' && !this.inBounds(f.to)) throw new Error(`A portal leads outside the board at ${cellKey(f.to)}`);
      if (this.fixed.has(cellKey(f.cell))) throw new Error(`Two fixtures share the cell ${cellKey(f.cell)}`);
      this.fixed.set(cellKey(f.cell), f);
    }
  }

  inBounds(cell: Cell): boolean {
    return cell.row >= 0 && cell.row < this.rows && cell.col >= 0 && cell.col < this.cols;
  }

  occupantAt(cell: Cell): string | undefined {
    return this.occupancy.get(cellKey(cell));
  }

  /** The wall or mirror on this cell, if any. Fixtures never move. */
  fixtureAt(cell: Cell): Fixture | undefined {
    return this.fixed.size === 0 ? undefined : this.fixed.get(cellKey(cell));
  }

  place(arrow: ArrowData): void {
    for (const cell of arrow.cells) {
      if (!this.inBounds(cell)) {
        throw new Error(`Arrow "${arrow.id}" has a cell outside the board at ${cellKey(cell)}`);
      }
      const existing = this.occupantAt(cell);
      if (existing !== undefined) {
        throw new Error(`Arrow "${arrow.id}" overlaps "${existing}" at ${cellKey(cell)}`);
      }
      const fixture = this.fixtureAt(cell);
      if (fixture) throw new Error(`Arrow "${arrow.id}" covers a ${fixture.kind} at ${cellKey(cell)}`);
    }
    for (const cell of arrow.cells) this.occupancy.set(cellKey(cell), arrow.id);
    this.placed.set(arrow.id, arrow);
  }

  /** True while the arrow with this id is on the board. */
  has(id: string): boolean {
    return this.placed.has(id);
  }

  /** The arrow with this id while it is on the board. */
  arrow(id: string): ArrowData | undefined {
    return this.placed.get(id);
  }

  remove(arrow: ArrowData): void {
    for (const cell of arrow.cells) {
      if (this.occupantAt(cell) === arrow.id) this.occupancy.delete(cellKey(cell));
    }
    this.placed.delete(arrow.id);
  }

  /** Removes every arrow; fixtures stay. */
  clear(): void {
    this.occupancy.clear();
    this.placed.clear();
  }
}

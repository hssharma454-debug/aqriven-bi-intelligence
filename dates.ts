// Date presets. Ranges are [start, end) in UTC. Business-timezone handling is a
// known limitation of v0.1 (see README).
export type Preset =
  | "today" | "yesterday" | "last7" | "last30"
  | "thisMonth" | "lastMonth" | "quarter" | "year" | "custom";

export interface Range { start: Date; end: Date }
const DAY = 86_400_000;

export function resolveRange(
  preset: Preset,
  now: Date,
  custom?: { from: Date; to: Date }
): Range {
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const sod = Date.UTC(y, m, now.getUTCDate());
  const r = (a: number, b: number): Range => ({ start: new Date(a), end: new Date(b) });
  switch (preset) {
    case "today": return r(sod, sod + DAY);
    case "yesterday": return r(sod - DAY, sod);
    case "last7": return r(sod - 6 * DAY, sod + DAY);
    case "last30": return r(sod - 29 * DAY, sod + DAY);
    case "thisMonth": return r(Date.UTC(y, m, 1), Date.UTC(y, m + 1, 1));
    case "lastMonth": return r(Date.UTC(y, m - 1, 1), Date.UTC(y, m, 1));
    case "quarter": {
      const q = Math.floor(m / 3) * 3;
      return r(Date.UTC(y, q, 1), Date.UTC(y, q + 3, 1));
    }
    case "year": return r(Date.UTC(y, 0, 1), Date.UTC(y + 1, 0, 1));
    case "custom": {
      if (!custom) throw new Error("Custom range needs from and to dates.");
      const a = Date.UTC(custom.from.getUTCFullYear(), custom.from.getUTCMonth(), custom.from.getUTCDate());
      const b = Date.UTC(custom.to.getUTCFullYear(), custom.to.getUTCMonth(), custom.to.getUTCDate()) + DAY;
      if (b <= a) throw new Error("End date must be on or after start date.");
      return r(a, b);
    }
  }
}

/** Previous period: same length, ending where the current one starts. */
export function previousRange(range: Range): Range {
  const len = range.end.getTime() - range.start.getTime();
  return { start: new Date(range.start.getTime() - len), end: range.start };
}

export function inRange(d: Date, range: Range): boolean {
  return d >= range.start && d < range.end;
}

import { describe, it, expect } from "vitest";
import { resolveRange, previousRange } from "@/lib/dates";

const now = new Date("2026-12-08T10:00:00Z");
const iso = (d: Date) => d.toISOString().slice(0, 10);

describe("date presets", () => {
  it("today and yesterday", () => {
    const t = resolveRange("today", now);
    expect([iso(t.start), iso(t.end)]).toEqual(["2026-12-08", "2026-12-09"]);
    const y = resolveRange("yesterday", now);
    expect([iso(y.start), iso(y.end)]).toEqual(["2026-12-07", "2026-12-08"]);
  });
  it("last 7 days includes today", () => {
    expect(iso(resolveRange("last7", now).start)).toBe("2026-12-02");
  });
  it("months, quarter, year", () => {
    expect(iso(resolveRange("lastMonth", now).start)).toBe("2026-11-01");
    expect(iso(resolveRange("quarter", now).start)).toBe("2026-10-01");
    expect(iso(resolveRange("year", now).end)).toBe("2027-01-01");
  });
  it("custom range is inclusive of end day and validates order", () => {
    const r = resolveRange("custom", now, { from: new Date("2026-12-01"), to: new Date("2026-12-03") });
    expect(iso(r.end)).toBe("2026-12-04");
    expect(() => resolveRange("custom", now, { from: new Date("2026-12-05"), to: new Date("2026-12-01") })).toThrow();
  });
  it("previous range has same length", () => {
    const r = resolveRange("last7", now);
    const p = previousRange(r);
    expect(iso(p.start)).toBe("2026-11-25");
    expect(p.end).toEqual(r.start);
  });
});

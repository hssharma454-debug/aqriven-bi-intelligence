import { describe, it, expect } from "vitest";
import { computeSummary, changePct } from "@/services/finance";
import { resolveRange } from "@/lib/dates";

const range = resolveRange("thisMonth", new Date("2026-12-15T00:00:00Z"));
const d = (s: string) => new Date(s);

describe("finance", () => {
  const sales = [
    { date: d("2026-12-02"), refundedAmount: 0,
      items: [{ qty: 2, unitPrice: 10000, discount: 1000, unitCostAtSale: 4000 }] },
    { date: d("2026-12-05"), refundedAmount: 2000,
      items: [{ qty: 1, unitPrice: 5000, discount: 0, unitCostAtSale: 2000 }] },
    { date: d("2026-11-20"), refundedAmount: 0,
      items: [{ qty: 9, unitPrice: 9999, discount: 0, unitCostAtSale: 1 }] },
  ];
  const expenses = [
    { date: d("2026-12-03"), amount: 3000, isInventoryPurchase: false },
    { date: d("2026-12-04"), amount: 50000, isInventoryPurchase: true },
  ];

  it("computes P&L without double counting inventory purchases", () => {
    const s = computeSummary(sales, expenses, range);
    expect(s.netRevenue).toBe(22000);
    expect(s.cogs).toBe(10000);
    expect(s.grossProfit).toBe(12000);
    expect(s.operatingExpenses).toBe(3000);
    expect(s.netProfit).toBe(9000);
    expect(s.orders).toBe(2);
    expect(s.averageOrderValue).toBe(11000);
    expect(s.netMarginPct).toBeCloseTo(40.909, 2);
  });
  it("handles empty periods without dividing by zero", () => {
    const s = computeSummary([], [], range);
    expect(s.netMarginPct).toBeNull();
    expect(s.averageOrderValue).toBeNull();
  });
  it("changePct", () => {
    expect(changePct(150, 100)).toBe(50);
    expect(changePct(5, 0)).toBeNull();
  });
});

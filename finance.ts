// Documented formulas: see docs/FORMULAS.md. All values are minor units.
import { inRange, type Range } from "@/lib/dates";

export interface SaleItemInput {
  qty: number; unitPrice: number; discount: number; unitCostAtSale: number;
}
export interface SaleInput {
  date: Date; items: SaleItemInput[]; refundedAmount: number; customerId?: string | null;
}
export interface ExpenseInput {
  date: Date; amount: number;
  /** true for inventory purchases: NOT P&L expenses (cost flows via COGS). */
  isInventoryPurchase: boolean;
}
export interface Summary {
  orders: number;
  netRevenue: number; cogs: number; grossProfit: number;
  operatingExpenses: number; netProfit: number;
  grossMarginPct: number | null; netMarginPct: number | null;
  averageOrderValue: number | null;
}

export function computeSummary(
  sales: SaleInput[], expenses: ExpenseInput[], range: Range
): Summary {
  const s = sales.filter((x) => inRange(x.date, range));
  const e = expenses.filter((x) => inRange(x.date, range));

  let revenue = 0, cogs = 0, refunds = 0;
  for (const sale of s) {
    for (const it of sale.items) {
      revenue += it.qty * it.unitPrice - it.discount;
      cogs += it.qty * it.unitCostAtSale;
    }
    refunds += sale.refundedAmount;
  }
  const netRevenue = revenue - refunds;
  const grossProfit = netRevenue - cogs;
  const operatingExpenses = e
    .filter((x) => !x.isInventoryPurchase)
    .reduce((a, x) => a + x.amount, 0);
  const netProfit = grossProfit - operatingExpenses;
  const pct = (n: number) => (netRevenue === 0 ? null : (n / netRevenue) * 100);

  return {
    orders: s.length, netRevenue, cogs, grossProfit, operatingExpenses, netProfit,
    grossMarginPct: pct(grossProfit), netMarginPct: pct(netProfit),
    averageOrderValue: s.length === 0 ? null : Math.round(netRevenue / s.length),
  };
}

/** Percent change vs previous period. null when previous is 0 (undefined). */
export function changePct(current: number, previous: number): number | null {
  return previous === 0 ? null : ((current - previous) / Math.abs(previous)) * 100;
}

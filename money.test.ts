import { describe, it, expect } from "vitest";
import { toMinor, formatMoney } from "@/lib/money";

describe("money", () => {
  it("parses decimals to minor units", () => {
    expect(toMinor("12.5")).toBe(1250);
    expect(toMinor("0.07")).toBe(7);
    expect(toMinor(100)).toBe(10000);
    expect(toMinor("-3.20")).toBe(-320);
  });
  it("rejects invalid input", () => {
    expect(() => toMinor("abc")).toThrow();
    expect(() => toMinor("1.234")).toThrow();
    expect(() => toMinor("")).toThrow();
  });
  it("formats currency", () => {
    expect(formatMoney(123456, "USD", "en-US")).toBe("$1,234.56");
  });
});

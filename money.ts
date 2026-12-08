// All money is stored as integer minor units (paise/cents). All six supported
// currencies use 2 decimal places.
export const CURRENCIES = ["INR", "USD", "GBP", "EUR", "CAD", "AUD"] as const;
export type CurrencyCode = (typeof CURRENCIES)[number];

/** Parse "1234.56" (or number) into minor units. Throws on invalid input. */
export function toMinor(input: string | number): number {
  const s = String(input).trim();
  if (!/^-?\d+(\.\d{1,2})?$/.test(s)) {
    throw new Error(`Invalid amount: "${s}". Use digits with up to 2 decimals.`);
  }
  const neg = s.startsWith("-");
  const [whole, frac = ""] = s.replace("-", "").split(".");
  const minor = Number(whole) * 100 + Number(frac.padEnd(2, "0"));
  if (!Number.isSafeInteger(minor)) throw new Error("Amount too large.");
  return neg ? -minor : minor;
}

export function fromMinor(minor: number): number {
  return minor / 100;
}

export function formatMoney(minor: number, currency: CurrencyCode, locale = "en-IN"): string {
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(fromMinor(minor));
}

export { cn } from "cn"

const currencyLocaleMap: Record<string, string> = {
  GBP: "en-GB",
  USD: "en-US",
  EUR: "de-DE",
  BDT: "bn-BD",
};

const currencySymbolMap: Record<string, string> = {
  GBP: "£",
  USD: "$",
  EUR: "€",
  BDT: "৳",
};

/**
 * Resolve active currency.
 * Priority: explicit arg → NEXT_PUBLIC_CURRENCY → window settings → GBP
 */
export function getActiveCurrency(currency?: string): string {
  if (currency) return String(currency).toUpperCase();

  const envCurrency = process.env.NEXT_PUBLIC_CURRENCY?.trim();
  if (envCurrency) return envCurrency.toUpperCase();

  if (typeof window !== "undefined") {
    try {
      const settings = (window as any).__SETTINGS_DATA__;
      const fromSettings =
        settings?.restaurantSettings?.currency ||
        settings?.config?.setting?.currency ||
        settings?.config?.setting?.restaurant?.currency ||
        settings?.currency;
      if (fromSettings) return String(fromSettings).toUpperCase();
    } catch {
      // ignore
    }
  }

  return "GBP";
}

/**
 * Format a monetary value using the restaurant currency (GBP / USD / EUR / …).
 * Call with no value to get just the currency symbol: formatCurrency() → "£" | "$" | "€"
 */
export function formatCurrency(
  value?: number | string,
  currency?: string,
): string {
  const activeCurrency = getActiveCurrency(currency);
  const locale = currencyLocaleMap[activeCurrency] || "en-GB";

  if (value === undefined) {
    try {
      const parts = new Intl.NumberFormat(locale, {
        style: "currency",
        currency: activeCurrency,
      }).formatToParts(0);
      const symbol = parts.find((part) => part.type === "currency")?.value;
      if (symbol) return symbol;
    } catch {
      // fallback below
    }
    return currencySymbolMap[activeCurrency] || "£";
  }

  const number = Number(value);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: activeCurrency,
  }).format(Number.isNaN(number) ? 0 : number);
}

export const getCurrencySymbol = (currency?: string): string =>
  formatCurrency(undefined, currency);


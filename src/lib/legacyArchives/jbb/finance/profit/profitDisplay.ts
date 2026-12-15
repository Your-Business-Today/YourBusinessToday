const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const wholePounds = new Intl.NumberFormat("en-GB", {
  maximumFractionDigits: 0,
});
const tenths = new Intl.NumberFormat("en-GB", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const hundredths = new Intl.NumberFormat("en-GB", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const Thresholds = {
  million: 1_000_000,
  tenThousand: 10_000,
  thousand: 1_000,
} as const;
const noFigure = "—";

/** How a profit figure reads: muted at nothing, positive above it, negative below it. */
export type ProfitTone = "plain" | "muted" | "positive" | "negative";

/** An amount to the penny, as the Profit Summary wrote it: "£12,450.00". */
export function profitMoneyOf(amount: number): string {
  return pounds.format(amount);
}

/** An amount with its sign shown, a dash at nothing: "+£1,200", "-£300". */
export function signedMoneyOf(amount: number): string {
  if (amount === 0) return noFigure;
  const sign = amount > 0 ? "+" : "-";
  return `${sign}£${wholePounds.format(Math.abs(amount))}`;
}

/** A share as a percentage to one place: "12.5%". */
export function shareOf(fraction: number): string {
  return `${tenths.format(fraction * 100)}%`;
}

/** An amount shortened for a tile or a warning: "£1.25m", "£45k", "£4.5k", "£450". */
export function compactMoneyOf(amount: number): string {
  const sign = amount < 0 ? "-" : "";
  return `${sign}£${compactPoundsOf(Math.abs(amount))}`;
}

function compactPoundsOf(size: number): string {
  if (size >= Thresholds.million)
    return `${hundredths.format(size / Thresholds.million)}m`;
  if (size >= Thresholds.tenThousand)
    return `${wholePounds.format(size / Thresholds.thousand)}k`;
  if (size >= Thresholds.thousand)
    return `${tenths.format(size / Thresholds.thousand)}k`;
  return wholePounds.format(size);
}

/** The tone a profit figure is shown in. */
export function profitToneOf(amount: number): ProfitTone {
  if (amount === 0) return "muted";
  return amount > 0 ? "positive" : "negative";
}

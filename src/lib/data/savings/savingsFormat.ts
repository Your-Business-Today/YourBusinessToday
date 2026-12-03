const wholePounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });
const poundsAndPence = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const hoursToOnePlace = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 1 });

/** How a figure on the savings screen is written: a sum of money, an hour's cost or a count of hours. */
export const figureFormats = {
	pounds: (amount: number) => wholePounds.format(amount),
	poundsAnHour: (amount: number) => `${poundsAndPence.format(amount)} an hour`,
	hours: (amount: number) => `${hoursToOnePlace.format(amount)} hours`
} as const;

export type FigureFormat = keyof typeof figureFormats;

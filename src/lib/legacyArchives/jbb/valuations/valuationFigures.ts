import { numberOf } from '../labour/labourFigures';

const money = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const percent = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 });
const wholePounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });

/** An amount as the valuation pages wrote it, to two places: "12,450.00". */
export function moneyOf(amount: number): string {
	return money.format(amount);
}

/** A percentage as the valuation pages wrote it, trailing places trimmed: "45%", "12.5%". */
export function percentOf(amount: number): string {
	return `${percent.format(amount)}%`;
}

/** A sum in whole pounds, as the certificate register wrote it: "£12,450". */
export function poundsOf(amount: number): string {
	return wholePounds.format(amount);
}

/** A kept amount read as a number. */
export function keptAmountOf(fields: Record<string, string>, column: string): number {
	return numberOf(fields[column]);
}

/** The total of an amount across rows. */
export function totalOf<Row>(rows: Row[], amountOf: (row: Row) => number): number {
	return rows.reduce((total, row) => total + amountOf(row), 0);
}

const monthYear = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const noValueMark = '—';

/** A kept month as the invoices section wrote it: "Nov 2026"; a dash where none was kept. */
export function monthOf(isoDate: string): string {
	const moment = new Date(isoDate);
	const isUnreadable = Number.isNaN(moment.getTime());
	if (isoDate === '' || isUnreadable) return noValueMark;
	return monthYear.format(moment);
}

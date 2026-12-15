import { outstandingGrossOf, outstandingNetOf, paidNetOf, settledFractionOf } from './billPayments';
import type { PurchaseCostLine } from './purchaseCostLines';

/** A purchase line still owed, as the unpaid list showed it. */
export type UnpaidPurchaseLine = PurchaseCostLine & {
	settledNet: number;
	outstandingNet: number;
	outstandingGross: number;
	isPartPaid: boolean;
};

const unpaid = 0;
const wholly = 1;

/** The lines still owed, by supplier, then date with an undated line last, then invoice number. */
export function unpaidPurchaseLinesOf(lines: PurchaseCostLine[]): UnpaidPurchaseLine[] {
	return lines
		.map(unpaidLineOf)
		.filter((line) => line.outstandingNet !== 0)
		.sort(bySupplierThenDate);
}

function unpaidLineOf(line: PurchaseCostLine): UnpaidPurchaseLine {
	const fraction = settledFractionOf(line);
	return {
		...line,
		settledNet: paidNetOf(line.net, fraction),
		outstandingNet: outstandingNetOf(line.net, fraction),
		outstandingGross: outstandingGrossOf(line.net, line.tax, fraction),
		isPartPaid: fraction > unpaid && fraction < wholly
	};
}

/** What has been paid on lines whose bill is only part paid. */
export function settledOnPartPaidOf(lines: PurchaseCostLine[]): number {
	return lines.map(unpaidLineOf).filter((line) => line.isPartPaid).reduce((total, line) => total + line.settledNet, 0);
}

function bySupplierThenDate(first: UnpaidPurchaseLine, second: UnpaidPurchaseLine): number {
	const supplier = first.supplier.toLowerCase().localeCompare(second.supplier.toLowerCase());
	if (supplier !== 0) return supplier;
	const date = datedFirst(first.date, second.date);
	if (date !== 0) return date;
	return first.invoiceNumber.localeCompare(second.invoiceNumber);
}

function datedFirst(first: string, second: string): number {
	if (first === second) return 0;
	if (first === '') return 1;
	if (second === '') return -1;
	return first.localeCompare(second);
}

/** The unpaid list's footer: the lines' net, what is settled, and what is still owed net and gross. */
export type UnpaidTotals = { net: number; settledNet: number; outstandingNet: number; outstandingGross: number };

/** The footer summed over the lines still owed. */
export function unpaidTotalsOf(lines: UnpaidPurchaseLine[]): UnpaidTotals {
	const sumOf = (figure: (line: UnpaidPurchaseLine) => number) => lines.reduce((total, line) => total + figure(line), 0);
	return {
		net: sumOf((line) => line.net),
		settledNet: sumOf((line) => line.settledNet),
		outstandingNet: sumOf((line) => line.outstandingNet),
		outstandingGross: sumOf((line) => line.outstandingGross)
	};
}

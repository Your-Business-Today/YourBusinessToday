const hundredths = 100;
const significantDigits = 12;
const unpaid = 0;
const wholly = 1;
const paidStatus = 'PAID';

/** An amount to the penny, a half penny rounded away from nought as the portal's decimals rounded it. */
export function roundAwayFromZero(amount: number): number {
	const exactPence = Number((Math.abs(amount) * hundredths).toPrecision(significantDigits));
	const pence = Math.round(exactPence);
	return (Math.sign(amount) * pence) / hundredths;
}

/** What a bill's payment stands at, as Xero last told the portal. */
export type BillStanding = { invoiceTotal: number; amountDue: number; invoiceStatus: string };

/** How much of a bill Xero has settled, nought to one; a bill with no total is settled only when Xero calls it paid. */
export function settledFractionOf({ invoiceTotal, amountDue, invoiceStatus }: BillStanding): number {
	if (invoiceTotal <= unpaid) return invoiceStatus.toUpperCase() === paidStatus ? wholly : unpaid;
	const settled = (invoiceTotal - amountDue) / invoiceTotal;
	return Math.min(wholly, Math.max(unpaid, settled));
}

/** The part of a line's net that has been paid. */
export function paidNetOf(net: number, fraction: number): number {
	if (fraction === wholly) return net;
	if (fraction === unpaid) return unpaid;
	return roundAwayFromZero(net * fraction);
}

/** The part of a line's net still owed. */
export function outstandingNetOf(net: number, fraction: number): number {
	return net - paidNetOf(net, fraction);
}

/** The part of a line's gross still owed. */
export function outstandingGrossOf(net: number, tax: number, fraction: number): number {
	if (fraction === unpaid) return net + tax;
	if (fraction === wholly) return unpaid;
	return roundAwayFromZero((net + tax) * (wholly - fraction));
}

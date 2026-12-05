import { formatPoundsAndPence, sumMoney, toPence } from './money';
import { validateMoney } from './moneyColumn';

/** One invoice's share of a bank line that paid several: the invoice and how much of the line went to it. */
export type InvoiceShare = { invoiceId: string; amount: number };

/** How many invoices one line may pay at once: two at least, since one is invoicePayment, and as many as a remittance lists. */
export const invoiceSharesLimits = { fewest: 2, most: 50 } as const;

const nothing = 0;

/** Each invoice's share as given, or why they cannot be: an invoice named twice, a share of nothing, or shares not adding up to the line. */
export function validateInvoiceShares(payments: unknown, lineAmount: number): InvoiceShare[] | string {
	const { fewest, most } = invoiceSharesLimits;
	const isListInRange = Array.isArray(payments) && payments.length >= fewest && payments.length <= most;
	if (!isListInRange) return `payments lists ${fewest} to ${most} invoices, each with invoiceId and amount; for one invoice give invoicePayment.`;
	const shares: InvoiceShare[] = [];
	for (const [index, given] of (payments as unknown[]).entries()) {
		const share = validateShare(given, index + 1);
		if (typeof share === 'string') return share;
		shares.push(share);
	}
	return sharesRefusal(shares, lineAmount) ?? shares;
}

function validateShare(given: unknown, number: number): InvoiceShare | string {
	const fields = (typeof given === 'object' && given !== null ? given : {}) as Record<string, unknown>;
	if (typeof fields.invoiceId !== 'string') return `Payment ${number}: invoiceId is the invoice, by its id as list_invoices gives it.`;
	const amount = validateMoney(`payment ${number} amount`, fields.amount);
	if (typeof amount === 'string') return amount;
	if (amount === nothing) return `Payment ${number}: amount is above zero.`;
	return { invoiceId: fields.invoiceId, amount };
}

function sharesRefusal(shares: InvoiceShare[], lineAmount: number): string | null {
	const invoiceIds = new Set(shares.map((share) => share.invoiceId));
	if (invoiceIds.size !== shares.length) return 'Each invoice is named once; give one amount for an invoice the line paid.';
	const total = sumMoney(shares.map((share) => share.amount));
	if (toPence(total) === toPence(lineAmount)) return null;
	return `The payments come to ${formatPoundsAndPence(total)} but the line is ${formatPoundsAndPence(lineAmount)}; they add up to the line to the penny.`;
}

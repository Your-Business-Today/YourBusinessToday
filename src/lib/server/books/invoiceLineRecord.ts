import { moneyOfLine } from '$lib/data/books/linesWithVat';
import type { InvoiceLineInput } from '$lib/data/books/invoiceLineRules';
import type { LineVatRate } from '$lib/data/vat/lineVatRates';
import type { InvoiceLine } from './invoiceRecord';

export type InvoiceLineRow = {
	id: string;
	description: string;
	quantity: number | string;
	unit_price: number | string;
	income_account_id: string;
	cost_centre_id: string | null;
	vat_rate: LineVatRate;
	vat_percent: number | string;
};

export const invoiceLineColumns = 'id, description, quantity, unit_price, income_account_id, cost_centre_id, vat_rate, vat_percent';

export function fromInvoiceLineRow(row: InvoiceLineRow): InvoiceLine {
	const quantity = Number(row.quantity);
	const unitPrice = Number(row.unit_price);
	const vatPercent = Number(row.vat_percent);
	const { net: amount, vat, gross } = moneyOfLine({ quantity, unitPrice, vatPercent });
	return {
		id: row.id,
		description: row.description,
		quantity,
		unitPrice,
		amount,
		vat,
		gross,
		vatRate: row.vat_rate,
		vatPercent,
		incomeAccountId: row.income_account_id,
		costCentreId: row.cost_centre_id
	};
}

/** The columns books_invoice_lines keeps for a line, in its place on the invoice. */
export function toInvoiceLineRow(organisationId: string, invoiceId: string, line: InvoiceLineInput, position: number) {
	return {
		organisation_id: organisationId,
		invoice_id: invoiceId,
		description: line.description,
		quantity: line.quantity,
		unit_price: line.unitPrice,
		income_account_id: line.incomeAccountId,
		cost_centre_id: line.costCentreId,
		vat_rate: line.vatRate,
		vat_percent: line.vatPercent,
		position
	};
}

/** The figures of a line that say what it comes to, as read beside its invoice. */
export type LineAmountRow = { invoice_id: string; quantity: number | string; unit_price: number | string; vat_percent: number | string };

/** What one line comes to with its VAT: what its invoice is owed for it. */
export function grossOfLineRow(row: LineAmountRow): number {
	return moneyOfLine({ quantity: Number(row.quantity), unitPrice: Number(row.unit_price), vatPercent: Number(row.vat_percent) }).gross;
}

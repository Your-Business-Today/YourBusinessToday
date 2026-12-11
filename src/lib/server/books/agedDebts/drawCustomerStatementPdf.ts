import { formatBritishDate } from '$lib/data/britishDate';
import { formatPoundsAndPence } from '$lib/data/books/money';
import { ageBandLabels, ageBands } from '$lib/data/books/agedDebts/ageBands';
import type { CustomerStatement } from '$lib/data/books/agedDebts/customerStatement';
import type { DebtInvoice } from '$lib/data/books/agedDebts/agedDebts';
import { a4Page, writingWidth } from '$lib/server/books/invoicePdf/invoicePdfLayout';
import { InvoicePdfSheet } from '$lib/server/books/invoicePdf/invoicePdfSheet';
import { headingRowOf, howToPayRowsOf, partyRowsOf, penStyles, rowOf } from '$lib/server/books/invoicePdf/invoicePdfRows';

const wholeWidth = { x: a4Page.margin, width: writingWidth };
const halfWidth = writingWidth / 2;

const invoiceRow = (invoice: DebtInvoice) =>
	rowOf(`${invoice.printedNumber}   issued ${formatBritishDate(invoice.issueDate)}   due ${formatBritishDate(invoice.dueDate)}   ${formatPoundsAndPence(invoice.owed)}   ${ageBandLabels[invoice.band]}`, penStyles.body);

/** The statement drawn as an A4 PDF in the seller's name: both companies, every unpaid invoice, the age bands and how to pay. */
export async function drawCustomerStatementPdf(statement: CustomerStatement): Promise<Uint8Array> {
	const { seller, customer, debts } = statement;
	const { invoices, bands, total } = debts;
	const title = `Statement of account as at ${formatBritishDate(statement.asAt)}`;
	const sheet = await InvoicePdfSheet.open(title, seller.name, rowOf(`${title} from ${seller.name}, continued`, penStyles.muted));
	sheet.writeColumns([
		{ rows: [rowOf('Statement', penStyles.title), ...partyRowsOf('From', seller)], x: a4Page.margin, width: halfWidth },
		{ rows: [rowOf(title, penStyles.strong)], x: a4Page.margin + halfWidth, width: halfWidth, isRightAligned: true }
	]);
	sheet.space();
	sheet.writeFlowing({ rows: partyRowsOf('To', customer), ...wholeWidth });
	sheet.space();
	const invoiceRows = invoices.length === 0 ? [rowOf('Nothing is owed.', penStyles.muted)] : invoices.map(invoiceRow);
	sheet.writeFlowing({ rows: [headingRowOf('Unpaid invoices'), ...invoiceRows], ...wholeWidth });
	sheet.space();
	const bandRows = ageBands.map((band) => rowOf(`${ageBandLabels[band]}: ${formatPoundsAndPence(bands[band])}`, penStyles.body));
	sheet.writeFlowing({ rows: [headingRowOf('By age'), ...bandRows, rowOf(`Total owed: ${formatPoundsAndPence(total)}`, penStyles.strong)], ...wholeWidth });
	sheet.space();
	sheet.writeFlowing({ rows: howToPayRowsOf(statement.howToPay), ...wholeWidth });
	return sheet.save();
}

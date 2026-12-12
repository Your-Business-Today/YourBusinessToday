import type { QuoteInvoicing } from '$lib/data/quotes/quoteInvoicing';
import type { RaisedFromQuote } from '$lib/server/leadQuotes/billing/raiseInvoiceFromQuote';

function notRaisedWords(notRaised: string[]): string {
	return notRaised.length === 0 ? '' : ` Not raised, to bill by hand as they come: ${notRaised.join(', ')}.`;
}

/** What raising an accepted quote did, for a Claude: the draft invoice and the schedules, by the ids the Books tools take. */
export function describeRaisedFromQuote(companyName: string, raised: RaisedFromQuote): string {
	const { version, invoiceId, scheduleIds, notRaised } = raised;
	const invoice = invoiceId === null ? 'no invoice (no one-off lines)' : `draft invoice ${invoiceId}`;
	const schedules = scheduleIds.length === 0 ? 'no billing schedule' : `billing schedule(s) ${scheduleIds.join(', ')}`;
	return `Raised version ${version} of the quote for ${companyName}: ${invoice} and ${schedules}.${notRaisedWords(notRaised)} read_invoice reads the invoice.`;
}

/** What an accepted version raised, in one sentence, or that it has raised nothing yet. */
export function describeQuoteInvoicing(invoicing: QuoteInvoicing | null): string {
	if (invoicing === null) return 'Billing: nothing raised from this version.';
	const { invoiceNumber, invoiceId, schedules } = invoicing;
	const invoice = invoiceId === null ? 'no invoice' : `invoice number ${invoiceNumber} (invoiceId ${invoiceId})`;
	const titles = schedules.map(({ title }) => `"${title}"`);
	const scheduled = titles.length === 0 ? '' : `, and the billing schedule(s) ${titles.join(', ')}`;
	return `Billing: raised ${invoice}${scheduled}.`;
}

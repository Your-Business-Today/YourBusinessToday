import { quoteStandingWords, type QuoteStanding } from '$lib/data/quotes/quoteStanding';
import type { QuoteInvoicing } from '$lib/data/quotes/quoteInvoicing';

export const incomeAccountRefusal = 'incomeAccountId is an income account in these books, as list_ledger_accounts gives its id; leave it out when every priced line names its own.';

export function notAcceptedRefusal(version: number, standing: QuoteStanding): string {
	return `Version ${version} is not accepted: it stands ${quoteStandingWords[standing].toLowerCase()}. Only a version the customer signed raises an invoice.`;
}

export function raisedAlreadyRefusal(version: number, invoicing: QuoteInvoicing | null): string {
	const invoice = invoicing === null || invoicing.invoiceNumber === null ? '' : ` Its draft invoice is number ${invoicing.invoiceNumber}.`;
	return `Version ${version} raised its billing already, and a version raises it once.${invoice}`;
}

export function needingAccountRefusal(lineNames: string[]): string {
	return `${lineNames.join(', ')} name${lineNames.length === 1 ? 's' : ''} no income account: give incomeAccountId, the income account they post to.`;
}

export const nothingToRaise = 'Nothing on this quote is priced to raise: day rates and stages not priced are billed as they come, by hand.';

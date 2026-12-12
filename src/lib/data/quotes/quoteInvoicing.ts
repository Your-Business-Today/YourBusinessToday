import type { BillingChoice } from '$lib/data/books/organisationBilling';

/** What an accepted version raised in the Books: the invoice drafted, by its number, and each billing schedule, by its title. */
export type QuoteInvoicing = {
	invoiceId: string | null;
	invoiceNumber: number | null;
	schedules: { id: string; title: string }[];
	raisedAt: string;
};

/** The quote an invoice was raised from: whose register it is on, and which version. */
export type InvoiceQuoteSource = { clientId: string; companyName: string; version: number };

/** What the quote's page shows of its billing: what it raised, whether Books is on to raise it, and the income accounts it could post to. */
export type QuoteBillingOnPage = { invoicing: QuoteInvoicing | null; isBooksOn: boolean; incomeAccounts: BillingChoice[] };

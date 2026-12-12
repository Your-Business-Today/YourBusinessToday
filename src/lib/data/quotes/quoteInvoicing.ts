/** What an accepted version raised in the Books: the invoice drafted, by its number, and each billing schedule, by its title. */
export type QuoteInvoicing = {
	invoiceId: string | null;
	invoiceNumber: number | null;
	schedules: { id: string; title: string }[];
	raisedAt: string;
};

/** The quote an invoice was raised from: whose register it is on, and which version. */
export type InvoiceQuoteSource = { clientId: string; companyName: string; version: number };

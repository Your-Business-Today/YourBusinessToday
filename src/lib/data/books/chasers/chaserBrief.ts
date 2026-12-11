import type { HowToPay } from '$lib/data/books/invoiceDocument';
import type { Chase } from '$lib/data/books/chases/chase';
import type { InvoiceChaseStanding } from '$lib/data/books/chases/chaseStanding';

/** What a person's Claude is handed to write a chaser: who to whom, the unpaid invoices and their chasing, how to pay and where the statement is. */
export type ChaserBrief = {
	asAt: string;
	sellerName: string;
	customerId: string;
	customerName: string;
	contactName: string;
	sendTo: string;
	standings: InvoiceChaseStanding[];
	chases: Chase[];
	howToPay: HowToPay;
	statementAddress: string;
};

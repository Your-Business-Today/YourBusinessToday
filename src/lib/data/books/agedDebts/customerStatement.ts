import type { DocumentParty, HowToPay } from '$lib/data/books/invoiceDocument';
import type { CustomerDebts } from './agedDebts';

/** A statement of account to send a customer: from the seller, as at a day, every unpaid invoice by age, and how to pay. */
export type CustomerStatement = { asAt: string; seller: DocumentParty; customer: DocumentParty; debts: CustomerDebts; howToPay: HowToPay };

/** The statement's file name, for the customer and the day. */
export function customerStatementFilenameOf(statement: CustomerStatement): string {
	const { customer } = statement;
	const name = customer.name.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
	return `Statement-${name || 'customer'}-${statement.asAt}.pdf`;
}

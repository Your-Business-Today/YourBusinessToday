import { portalAddress } from '$lib/portal/portalAddress';
import { booksPathOf } from './booksPaths';

const agedDebtsSegment = 'aged-debts';
const statementPdfSegment = 'statement.pdf';

/** The aged debts page, and one customer's statement of account as a PDF, also as a full address for a Claude to hand over. */
export function booksAgedDebtsPathOf(organisationId: string): string {
	return `${booksPathOf(organisationId)}/${agedDebtsSegment}`;
}

export function customerStatementPdfPathOf(organisationId: string, customerId: string): string {
	return `${booksCustomerDebtsPathOf(organisationId, customerId)}/${statementPdfSegment}`;
}

export function customerStatementAddressOf(organisationId: string, customerId: string): string {
	return `${portalAddress.origin}${customerStatementPdfPathOf(organisationId, customerId)}`;
}

/** One customer's unpaid invoices and the chases of them. */
export function booksCustomerDebtsPathOf(organisationId: string, customerId: string): string {
	return `${booksAgedDebtsPathOf(organisationId)}/${customerId}`;
}

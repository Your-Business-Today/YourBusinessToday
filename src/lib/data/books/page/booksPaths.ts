import { organisationModuleRouteSegments } from '$lib/data/organisationModules';
import { portalAddress } from '$lib/portal/portalAddress';
import { spanQueryOf, type EntriesSpan } from './booksPeriodQuery';

const accountsSegment = 'accounts';
const invoicesSegment = 'invoices';
const invoicePdfSegment = 'pdf';
const changeSegment = 'change';
const newRecordSegment = 'new';
const newScheduleSegment = 'new-schedule';
const costsSegment = 'costs';
const suppliersSegment = 'suppliers';
const payRunsSegment = 'pay-runs';
const statementsSegment = 'statements';

/** The books page of an organisation, as the side bar opens it. */
export function booksPathOf(organisationId: string): string {
	return `/organisations/${organisationId}/${organisationModuleRouteSegments.books}`;
}

/** The page listing the entries behind one account's figure over a span of days. */
export function accountEntriesPathOf(organisationId: string, accountCode: string, span: EntriesSpan): string {
	const accountPath = `${booksPathOf(organisationId)}/${accountsSegment}/${encodeURIComponent(accountCode)}`;
	return `${accountPath}?${spanQueryOf(span)}`;
}

/** The books page over the same days, from an account's entries. */
export function booksPathOver(organisationId: string, span: EntriesSpan): string {
	return `${booksPathOf(organisationId)}?${spanQueryOf(span)}`;
}

/** The page listing every one of the organisation's invoices by status, with its customers and billing schedules. */
export function booksInvoicesPathOf(organisationId: string): string {
	return `${booksPathOf(organisationId)}/${invoicesSegment}`;
}

/** The page where a person drafts an invoice to one of the organisation's customers. */
export function booksNewInvoicePathOf(organisationId: string): string {
	return `${booksInvoicesPathOf(organisationId)}/${newRecordSegment}`;
}

/** The page where a person sets up what one of the organisation's customers is billed again and again. */
export function booksNewSchedulePathOf(organisationId: string): string {
	return `${booksInvoicesPathOf(organisationId)}/${newScheduleSegment}`;
}

/** The page listing the organisation's costs, those owed first. */
export function booksCostsPathOf(organisationId: string): string {
	return `${booksPathOf(organisationId)}/${costsSegment}`;
}

/** The page of one cost from a supplier. */
export function booksCostPathOf(organisationId: string, expenseId: string): string {
	return `${booksCostsPathOf(organisationId)}/${expenseId}`;
}

/** The page where a person records a cost from a supplier. */
export function booksNewCostPathOf(organisationId: string): string {
	return `${booksCostsPathOf(organisationId)}/${newRecordSegment}`;
}

/** The page that shows one of the organisation's invoices as a document, to the people keeping its books. */
export function booksInvoicePathOf(organisationId: string, invoiceId: string): string {
	return `${booksInvoicesPathOf(organisationId)}/${invoiceId}`;
}

/** The page where a draft invoice is changed before it is issued. */
export function booksInvoiceChangePathOf(organisationId: string, invoiceId: string): string {
	return `${booksInvoicePathOf(organisationId, invoiceId)}/${changeSegment}`;
}

/** The same invoice as a PDF to download. */
export function booksInvoicePdfPathOf(organisationId: string, invoiceId: string): string {
	return `${booksInvoicePathOf(organisationId, invoiceId)}/${invoicePdfSegment}`;
}

/** The invoice document's full address, for a person's Claude to hand over as a link. */
export function booksInvoiceAddressOf(organisationId: string, invoiceId: string): string {
	return `${portalAddress.origin}${booksInvoicePathOf(organisationId, invoiceId)}`;
}

/** The organisation's register of suppliers, and one supplier with its bills. */
export function booksSuppliersPathOf(organisationId: string): string {
	return `${booksPathOf(organisationId)}/${suppliersSegment}`;
}

export function booksSupplierPathOf(organisationId: string, supplierId: string): string {
	return `${booksSuppliersPathOf(organisationId)}/${supplierId}`;
}

/** One of a supplier's statements, set against the books. */
export function booksStatementPathOf(organisationId: string, supplierId: string, statementId: string): string {
	return `${booksSupplierPathOf(organisationId, supplierId)}/${statementsSegment}/${statementId}`;
}

/** The organisation's pay runs, and one run with each bill it pays. */
export function booksPayRunsPathOf(organisationId: string): string {
	return `${booksPathOf(organisationId)}/${payRunsSegment}`;
}

export function booksPayRunPathOf(organisationId: string, payRunId: string): string {
	return `${booksPayRunsPathOf(organisationId)}/${payRunId}`;
}

const cisStatementsSegment = 'cis';

/** A subcontractor's CIS payment and deduction statement for one tax month. */
export function booksCisStatementPathOf(organisationId: string, supplierId: string, taxMonth: string): string {
	return `${booksSupplierPathOf(organisationId, supplierId)}/${cisStatementsSegment}/${taxMonth}`;
}

const cisReturnsSegment = 'cis';

/** The page of the organisation's CIS300 returns, a tax month to a row. */
export function booksCisReturnsPathOf(organisationId: string): string {
	return `${booksPathOf(organisationId)}/${cisReturnsSegment}`;
}

/** One tax month's CIS300 return. */
export function booksCisReturnPathOf(organisationId: string, taxMonth: string): string {
	return `${booksCisReturnsPathOf(organisationId)}/${taxMonth}`;
}

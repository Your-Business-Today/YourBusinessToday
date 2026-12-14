import { booksCostsPathOf, booksPathOf, booksSupplierPathOf } from './booksPaths';

/** The page of one cost from a supplier. */
export function booksCostPathOf(organisationId: string, expenseId: string): string {
	return `${booksCostsPathOf(organisationId)}/${expenseId}`;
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

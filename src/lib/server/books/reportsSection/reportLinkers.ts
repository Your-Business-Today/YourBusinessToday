import { accountEntriesPathOf } from '$lib/data/books/page/booksPaths';
import { booksCustomerDebtsPathOf } from '$lib/data/books/page/agedDebtPaths';
import type { ReportLinkers } from './readReportSheets';

/** The pages a report's lines open in one organisation's books. */
export function reportLinkersOf(organisationId: string): ReportLinkers {
	return {
		linkEntries: (accountCode, span) => accountEntriesPathOf(organisationId, accountCode, span),
		linkCustomer: (customerId) => booksCustomerDebtsPathOf(organisationId, customerId)
	};
}

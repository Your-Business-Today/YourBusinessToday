import type { PageAgreement } from './pageAgreement';
import { booksServiceCostsAgreement } from './booksServiceCosts';
import { booksCisReturnAgreement, booksCisReturnsAgreement } from './booksCisReturns';
import { booksCustomerChasesAgreement } from './booksCustomerChases';
import { organisationMailboxesAgreement } from './organisationMailboxes';
import { booksCisStatementAgreement, booksSupplierAgreement, booksSuppliersAgreement } from './booksSuppliers';

/** The supplier register, a supplier's page and its CIS statement, the CIS300 returns, the services register, a customer's chasing and the mailboxes triaged into them. */
export const booksSupplierAndCisAgreements: PageAgreement[] = [
	booksSuppliersAgreement,
	booksSupplierAgreement,
	booksCisStatementAgreement,
	booksCisReturnsAgreement,
	booksCisReturnAgreement,
	booksServiceCostsAgreement,
	booksCustomerChasesAgreement,
	organisationMailboxesAgreement
];

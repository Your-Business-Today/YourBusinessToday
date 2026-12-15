import type { PageAgreement } from './pageAgreement';
import { booksServiceCostsAgreement } from './booksServiceCosts';
import { booksCisReturnAgreement, booksCisReturnsAgreement } from './booksCisReturns';
import { booksCisStatementAgreement, booksSupplierAgreement, booksSuppliersAgreement } from './booksSuppliers';

/** The supplier register, a supplier's page and its CIS statement, the CIS300 returns, and the services register. */
export const booksSupplierAndCisAgreements: PageAgreement[] = [
	booksSuppliersAgreement,
	booksSupplierAgreement,
	booksCisStatementAgreement,
	booksCisReturnsAgreement,
	booksCisReturnAgreement,
	booksServiceCostsAgreement
];

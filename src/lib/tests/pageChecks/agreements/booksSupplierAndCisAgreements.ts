import type { PageAgreement } from './pageAgreement';
import { booksCisReturnAgreement, booksCisReturnsAgreement } from './booksCisReturns';
import { booksCisStatementAgreement, booksSupplierAgreement, booksSuppliersAgreement } from './booksSuppliers';

/** The supplier register, a supplier's page and its CIS statement, and the CIS300 returns. */
export const booksSupplierAndCisAgreements: PageAgreement[] = [
	booksSuppliersAgreement,
	booksSupplierAgreement,
	booksCisStatementAgreement,
	booksCisReturnsAgreement,
	booksCisReturnAgreement
];

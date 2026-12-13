import type { PageAgreement } from './pageAgreement';
import { tradeReadyChecklistAgreement, tradeReadyRefundCheckAgreement } from './tradeReady';
import { tradeReadyGrossStatusAgreement, tradeReadyMakingTaxDigitalAgreement } from './tradeReadyChecks';
import { tradeReadyAccountAgreement } from './tradeReadyAccount';
import { tradeReadyExpensesAgreement } from './tradeReadyExpenses';
import { tradeReadyKeyDatesAgreement, tradeReadySetUpAgreement, tradeReadyWhoToCallAgreement } from './tradeReadyGuides';
import { tradeReadyInvoiceAgreement, tradeReadyStatementsAgreement } from './tradeReadyInvoice';

/** Every Trade Ready page, in the order of its tabs. */
export const tradeReadyAgreements: PageAgreement[] = [
	tradeReadyRefundCheckAgreement,
	tradeReadyChecklistAgreement,
	tradeReadyExpensesAgreement,
	tradeReadyGrossStatusAgreement,
	tradeReadyMakingTaxDigitalAgreement,
	tradeReadyInvoiceAgreement,
	tradeReadyStatementsAgreement,
	tradeReadySetUpAgreement,
	tradeReadyKeyDatesAgreement,
	tradeReadyWhoToCallAgreement,
	tradeReadyAccountAgreement
];

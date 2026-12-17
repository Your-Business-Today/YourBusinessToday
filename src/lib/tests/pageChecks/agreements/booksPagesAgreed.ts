import { booksBankAgreement } from './booksBank';
import { booksCashflowAgreement } from './booksCashflow';
import { booksCashflowSnapshotAgreement } from './booksCashflowSnapshot';
import { booksCashflowSnapshotsAgreement, booksCashflowWeekAgreement } from './booksCashflowWeeks';
import { booksChartAgreement } from './booksChart';
import { booksCostAgreement } from './booksCost';
import { booksDraftChangeAgreement, booksInvoiceAgreement } from './booksInvoice';
import { booksInvoicesAgreement } from './booksInvoices';
import { booksLoansAgreement } from './booksLoans';
import { booksNewInvoiceAgreement, booksNewScheduleAgreement } from './booksNewInvoices';
import { booksReportsAgreement } from './booksReports';
import { booksSupplierAndCisAgreements } from './booksSupplierAndCisAgreements';
import { booksVatAgreements } from './booksVatReturns';
import { portalBilledInvoiceAgreement, portalBillingAgreement } from './portalBilling';
import { taxCalculatorAgreement } from './taxCalculator';
import type { PageAgreement } from './pageAgreement';

/** The books: reports, the bank, cash flow, invoices, costs, returns, loans and the tax calculator. */
export const booksAgreements: PageAgreement[] = [
	booksReportsAgreement,
	booksBankAgreement,
	booksCashflowAgreement,
	booksCashflowSnapshotAgreement,
	booksCashflowWeekAgreement,
	booksCashflowSnapshotsAgreement,
	booksChartAgreement,
	booksInvoicesAgreement,
	booksInvoiceAgreement,
	portalBillingAgreement,
	portalBilledInvoiceAgreement,
	booksDraftChangeAgreement,
	booksNewInvoiceAgreement,
	booksNewScheduleAgreement,
	booksCostAgreement,
	...booksVatAgreements,
	...booksSupplierAndCisAgreements,
	booksLoansAgreement,
	taxCalculatorAgreement
];

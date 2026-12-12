import { booksBankAgreement } from './booksBank';
import { booksCashflowAgreement } from './booksCashflow';
import { booksCashflowSnapshotAgreement } from './booksCashflowSnapshot';
import { booksChartAgreement } from './booksChart';
import { booksCostAgreement } from './booksCost';
import { booksDraftChangeAgreement, booksInvoiceAgreement } from './booksInvoice';
import { booksInvoicesAgreement } from './booksInvoices';
import { booksLoansAgreement } from './booksLoans';
import { booksNewInvoiceAgreement, booksNewScheduleAgreement } from './booksNewInvoices';
import { booksReportsAgreement } from './booksReports';
import { clientsAgreement } from './clients';
import { leadsAgreement } from './leads';
import { projectDeploysAgreement } from './projectDeploys';
import type { PageAgreement } from './pageAgreement';

/** Every page with an agreement. A page joins by adding its agreement here; the Sales pages came first, then the books. */
export const agreedPages: PageAgreement[] = [
	leadsAgreement,
	clientsAgreement,
	projectDeploysAgreement,
	booksReportsAgreement,
	booksBankAgreement,
	booksCashflowAgreement,
	booksCashflowSnapshotAgreement,
	booksChartAgreement,
	booksInvoicesAgreement,
	booksInvoiceAgreement,
	booksDraftChangeAgreement,
	booksNewInvoiceAgreement,
	booksNewScheduleAgreement,
	booksCostAgreement,
	booksLoansAgreement
];

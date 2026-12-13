import { booksBankAgreement } from './booksBank';
import { booksCashflowAgreement } from './booksCashflow';
import { booksCashflowSnapshotAgreement } from './booksCashflowSnapshot';
import { booksChartAgreement } from './booksChart';
import { booksCostAgreement } from './booksCost';
import { booksDraftChangeAgreement, booksInvoiceAgreement } from './booksInvoice';
import { portalBilledInvoiceAgreement, portalBillingAgreement } from './portalBilling';
import { booksInvoicesAgreement } from './booksInvoices';
import { booksLoansAgreement } from './booksLoans';
import { booksNewInvoiceAgreement, booksNewScheduleAgreement } from './booksNewInvoices';
import { booksReportsAgreement } from './booksReports';
import { clientsAgreement } from './clients';
import { organisationDocumentAgreement, projectDocumentAgreement } from './documentSigning';
import { ideasAgreement } from './ideas';
import { leadsAgreement } from './leads';
import { notificationsAgreement } from './notifications';
import { legacyDataAgreement, legacyDataRowAgreement, legacyDataTableAgreement } from './legacyData';
import { legacyDataFilesAgreement, legacyDataSqlFileAgreement } from './legacyDataFiles';
import { jbbArchiveHomeAgreement, jbbArchiveNotYetAgreement } from './jbbArchive';
import { organisationAgreement } from './organisation';
import { privacyNoticeAgreement } from './privacyNotice';
import { projectDeploysAgreement } from './projectDeploys';
import { projectBoardAgreement } from './projectBoard';
import { projectErrorsAgreement } from './projectErrors';
import { projectsAgreement } from './projects';
import { signerPageAgreement } from './signerPage';
import { staffRecordAgreement } from './staffRecord';
import { teamCalendarAgreement } from './teamCalendar';
import { staffPayAgreement, staffPayPeriodAgreement } from './staffPayPages';
import { staffPayslipAgreement, staffPayslipsAgreement } from './staffPayslipPages';
import { booksCashflowSnapshotsAgreement, booksCashflowWeekAgreement } from './booksCashflowWeeks';
import { staffRegisterAgreement } from './staffRegister';
import { salesNewQuoteAgreement, salesQuoteAgreement, salesQuotesAgreement } from './salesQuotes';
import { leadQuoteTabAgreement } from './leadQuoteTab';
import { accountAgreement, secondStepAgreement } from './secondStep';
import { adminAgreement } from './admin';
import { taxCalculatorAgreement } from './taxCalculator';
import { tradeReadyChecklistAgreement, tradeReadyRefundCheckAgreement } from './tradeReady';
import { tradeReadyGrossStatusAgreement, tradeReadyMakingTaxDigitalAgreement } from './tradeReadyChecks';
import { tradeReadyExpensesAgreement } from './tradeReadyExpenses';
import { tradeReadyInvoiceAgreement } from './tradeReadyInvoice';
import type { PageAgreement } from './pageAgreement';

/** Every page with an agreement. A page joins by adding its agreement here; the Sales pages came first, then the books. */
export const agreedPages: PageAgreement[] = [
	leadsAgreement,
	clientsAgreement,
	projectDeploysAgreement,
	projectBoardAgreement,
	projectErrorsAgreement,
	notificationsAgreement,
	organisationAgreement,
	privacyNoticeAgreement,
	organisationDocumentAgreement,
	projectDocumentAgreement,
	signerPageAgreement,
	booksReportsAgreement,
	booksBankAgreement,
	booksCashflowAgreement,
	booksCashflowSnapshotAgreement,
	booksChartAgreement,
	booksInvoicesAgreement,
	booksInvoiceAgreement,
	portalBillingAgreement,
	portalBilledInvoiceAgreement,
	booksDraftChangeAgreement,
	booksNewInvoiceAgreement,
	salesQuotesAgreement,
	salesQuoteAgreement,
	salesNewQuoteAgreement,
	leadQuoteTabAgreement,
	booksNewScheduleAgreement,
	booksCostAgreement,
	booksLoansAgreement,
	staffRegisterAgreement,
	staffRecordAgreement,
	teamCalendarAgreement,
	staffPayAgreement,
	staffPayPeriodAgreement,
	staffPayslipsAgreement,
	staffPayslipAgreement,
	booksCashflowWeekAgreement,
	booksCashflowSnapshotsAgreement,
	ideasAgreement,
	projectsAgreement,
	legacyDataAgreement,
	legacyDataTableAgreement,
	legacyDataRowAgreement,
	legacyDataFilesAgreement,
	legacyDataSqlFileAgreement,
	jbbArchiveHomeAgreement,
	jbbArchiveNotYetAgreement,
	accountAgreement,
	secondStepAgreement,
	adminAgreement,
	tradeReadyRefundCheckAgreement,
	tradeReadyChecklistAgreement,
	tradeReadyExpensesAgreement,
	tradeReadyGrossStatusAgreement,
	tradeReadyMakingTaxDigitalAgreement,
	tradeReadyInvoiceAgreement,
	taxCalculatorAgreement
];

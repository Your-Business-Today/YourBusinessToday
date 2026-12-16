import { businessBrainPageAgreement } from './businessBrainPage';
import { companyBrainAgreement, organisationBrainAgreement } from './brainHomePages';
import { staffAgreements } from './staffPagesAgreed';
import { workflowMapAgreements } from './workflowMapPagesAgreed';
import { booksBankAgreement } from './booksBank';
import { booksCashflowAgreement } from './booksCashflow';
import { booksCashflowSnapshotAgreement } from './booksCashflowSnapshot';
import { booksChartAgreement } from './booksChart';
import { booksCostAgreement } from './booksCost';
import { booksVatAgreements } from './booksVatReturns';
import { booksSupplierAndCisAgreements } from './booksSupplierAndCisAgreements';
import { booksDraftChangeAgreement, booksInvoiceAgreement } from './booksInvoice';
import { portalBilledInvoiceAgreement, portalBillingAgreement } from './portalBilling';
import { booksInvoicesAgreement } from './booksInvoices';
import { booksLoansAgreement } from './booksLoans';
import { booksNewInvoiceAgreement, booksNewScheduleAgreement } from './booksNewInvoices';
import { booksReportsAgreement } from './booksReports';
import { clientsAgreement } from './clients';
import { pickedFirmAgreement, pipelineAgreement } from './pipeline';
import { companyPageAgreement, privacyPageAgreement } from './hostingPages';
import { trustPageAgreements } from './trustPagesAgreed';
import { organisationDocumentAgreement, projectDocumentAgreement } from './documentSigning';
import { ideasAgreement } from './ideas';
import { leadsAgreement } from './leads';
import { notificationsAgreement } from './notifications';
import { legacyArchiveAgreements } from './legacyArchiveAgreements';
import { organisationAgreement } from './organisation';
import { morningBriefAgreement } from './morningBrief';
import { privacyNoticeAgreement } from './privacyNotice';
import { projectDeploysAgreement } from './projectDeploys';
import { projectBoardAgreement } from './projectBoard';
import { projectErrorsAgreement } from './projectErrors';
import { projectStagedAgreement } from './projectStaged';
import { projectsAgreement } from './projects';
import { signerPageAgreement } from './signerPage';
import { booksCashflowSnapshotsAgreement, booksCashflowWeekAgreement } from './booksCashflowWeeks';
import { salesNewQuoteAgreement, salesQuoteAgreement, salesQuotesAgreement } from './salesQuotes';
import { leadQuoteTabAgreement } from './leadQuoteTab';
import { leadViewAgreements } from './leadViewPagesAgreed';
import { accountAgreement, secondStepAgreement } from './secondStep';
import { adminAgreement, adminPhoneLinesAgreement } from './admin';
import { taxCalculatorAgreement } from './taxCalculator';
import type { PageAgreement } from './pageAgreement';
import { tradeReadyAgreements } from './tradeReadyAgreements';

/** Every page with an agreement. A page joins by adding its agreement here; the Sales pages came first, then the books. */
export const agreedPages: PageAgreement[] = [
	leadsAgreement,
	clientsAgreement,
	pipelineAgreement,
	pickedFirmAgreement,
	companyPageAgreement,
	privacyPageAgreement,
	...trustPageAgreements,
	projectDeploysAgreement,
	projectBoardAgreement,
	projectErrorsAgreement,
	projectStagedAgreement,
	notificationsAgreement,
	organisationAgreement,
	morningBriefAgreement,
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
	...booksVatAgreements,
	...booksSupplierAndCisAgreements,
	booksLoansAgreement,
	...staffAgreements,
	booksCashflowWeekAgreement,
	booksCashflowSnapshotsAgreement,
	ideasAgreement,
	projectsAgreement,
	...legacyArchiveAgreements,
	accountAgreement,
	secondStepAgreement,
	adminAgreement,
	adminPhoneLinesAgreement,
	...tradeReadyAgreements,
	taxCalculatorAgreement,
	...workflowMapAgreements,
	...leadViewAgreements,
	businessBrainPageAgreement,
	organisationBrainAgreement,
	companyBrainAgreement
];

import { adminAgreement } from './admin';
import { adminPhoneLinesAgreement } from './adminPhoneLines';
import { adminDdbAgreement, adminDdbTranscriptAgreement } from './adminDdb';
import { booksAgreements } from './booksPagesAgreed';
import { companyBrainAgreement, organisationBrainAgreement } from './brainHomePages';
import { businessBrainPageAgreement } from './businessBrainPage';
import { organisationDocumentAgreement } from './documentSigning';
import { legalPageAgreements } from './hostingPages';
import { legacyArchiveAgreements } from './legacyArchiveAgreements';
import { notificationsAgreement } from './notifications';
import { organisationAgreements } from './organisationPagesAgreed';
import { projectAgreements } from './projectPagesAgreed';
import { salesAgreements } from './salesPagesAgreed';
import { accountAgreement, secondStepAgreement } from './secondStep';
import { signerPageAgreement } from './signerPage';
import { staffAgreements } from './staffPagesAgreed';
import { tradeReadyAgreements } from './tradeReadyAgreements';
import { trustPageAgreements } from './trustPagesAgreed';
import { workflowMapAgreements } from './workflowMapPagesAgreed';
import type { PageAgreement } from './pageAgreement';

/** Every page with an agreement, gathered by area. A page joins by adding its agreement to its area's list, never here. */
export const agreedPages: PageAgreement[] = [
	...salesAgreements,
	...booksAgreements,
	...projectAgreements,
	...staffAgreements,
	...organisationAgreements,
	...legalPageAgreements,
	...trustPageAgreements,
	...legacyArchiveAgreements,
	...tradeReadyAgreements,
	...workflowMapAgreements,
	notificationsAgreement,
	organisationDocumentAgreement,
	signerPageAgreement,
	accountAgreement,
	secondStepAgreement,
	adminAgreement,
	adminPhoneLinesAgreement,
	adminDdbAgreement,
	adminDdbTranscriptAgreement,
	businessBrainPageAgreement,
	organisationBrainAgreement,
	companyBrainAgreement
];

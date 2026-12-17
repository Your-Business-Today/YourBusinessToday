import { clientsAgreement } from './clients';
import { leadsAgreement } from './leads';
import { leadQuoteTabAgreement } from './leadQuoteTab';
import { leadViewAgreements } from './leadViewPagesAgreed';
import { pickedFirmAgreement, pipelineAgreement } from './pipeline';
import { salesNewQuoteAgreement, salesQuoteAgreement, salesQuotesAgreement } from './salesQuotes';
import type { PageAgreement } from './pageAgreement';

/** The Sales pages: leads, clients, the pipeline and quotes. */
export const salesAgreements: PageAgreement[] = [
	leadsAgreement,
	clientsAgreement,
	pipelineAgreement,
	pickedFirmAgreement,
	salesQuotesAgreement,
	salesQuoteAgreement,
	salesNewQuoteAgreement,
	leadQuoteTabAgreement,
	...leadViewAgreements
];

import type { LeadRefusal } from './leadNoRules';
import type { LeadDataDeletion } from './leadDataDeletion';

/** What decides whether a lead has said No, each as a UK date or null where it has not happened. */
export type LeadNoFacts = {
	hasSigned: boolean;
	hasAcceptedQuote: boolean;
	quoteDeclinedOn: string | null;
	refusal: LeadRefusal | null;
	roadmapFirstSeenOn: string | null;
	organisationOpenedOn: string | null;
	hasAcceptedFirstTerms: boolean;
	deletion: LeadDataDeletion | null;
};

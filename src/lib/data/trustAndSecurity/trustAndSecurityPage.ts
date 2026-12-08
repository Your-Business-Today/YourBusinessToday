import type { LegalDocument } from '$lib/data/legalDocument';
import type { FactsInForce } from './trustFactLine';
import { trustAiAndProvidersSections } from './trustAiAndProvidersSections';
import { trustHowWeWorkSections } from './trustHowWeWorkSections';
import { trustIncidentsAndLeavingSections } from './trustIncidentsAndLeavingSections';
import { trustQuestionsSections } from './trustQuestionsSections';
import { trustRecordsAndIntegrationsSections } from './trustRecordsAndIntegrationsSections';
import { trustWhereDataLivesSections } from './trustWhereDataLivesSections';

export const trustAndSecurityPath = '/security';

/** The page as it stands with the facts in force today. */
export function trustAndSecurityPageFor(facts: FactsInForce): LegalDocument {
	return {
		title: 'Trust and security',
		metaDescription:
			'How Your Business Today and every portal it builds keep your data safe: where it lives, who can get in, AI, the providers we use, and what happens if something goes wrong.',
		lastUpdatedOn: '8 December 2026',
		sections: [
			...trustHowWeWorkSections(facts),
			...trustWhereDataLivesSections(facts),
			...trustAiAndProvidersSections(facts),
			...trustRecordsAndIntegrationsSections,
			...trustIncidentsAndLeavingSections,
			...trustQuestionsSections
		]
	};
}

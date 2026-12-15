import { sourceKind } from '$lib/data/sourceKind';
import { researchTopicLabels, researchTopicSources, researchTopics, type ResearchTopic } from './researchTopics';
import type { BusinessBrainPartKind } from '$lib/data/businessBrainRules';
import type { ProspectFinding } from './prospectFinding';

/** The part of the business each finding is knowledge of, so a lead's brain holds its research where it belongs. */
const partOfTopic: Record<ResearchTopic, BusinessBrainPartKind> = {
	[researchTopics.whatTheyDo]: 'expertise',
	[researchTopics.whoDecides]: 'people',
	[researchTopics.theNumbers]: 'experience',
	[researchTopics.inTheNews]: 'experience',
	[researchTopics.howItRuns]: 'process'
};

export const researchPageKind = 'research_finding';

/** A finding as the page a lead's brain keeps it on: its topic the subject, the page it was read on the public source. */
export function researchPageOf({ topic, finding, sourceUrl }: ProspectFinding): Record<string, unknown> {
	const label = researchTopicLabels[topic];
	return {
		part: partOfTopic[topic],
		kind: researchPageKind,
		slug: `research-${topic.replaceAll('_', '-')}`,
		title: label,
		summary: `Found before first contact, from ${researchTopicSources[topic]}.`,
		body: finding,
		sourceTitle: `Research before first contact: ${label}`,
		sourceOrigin: sourceUrl,
		sourceSummary: `Read on a public page: ${researchTopicSources[topic]}.`,
		sourceKind: sourceKind.public
	};
}

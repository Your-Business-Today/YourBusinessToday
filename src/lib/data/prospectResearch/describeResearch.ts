import { findingsInOrder, missingTopics, nameTopics, type ProspectFinding } from './prospectFinding';
import { researchTopicLabels, researchTopicSources, type ResearchTopic } from './researchTopics';

/** A firm's five findings as a Claude reads them, each with its page, and what is still to find. */
export function describeFindings(firmName: string, findings: ProspectFinding[]): string {
	const lines = findingsInOrder(findings).map(({ topic, kept }) => findingLine(topic, kept));
	return [`Research on ${firmName}:`, ...lines, researchStanding(findings)].join('\n');
}

function findingLine(topic: ResearchTopic, kept: ProspectFinding | null): string {
	const label = `${researchTopicLabels[topic]} (${topic})`;
	if (kept === null) return `- ${label}: not found yet. Read it from ${researchTopicSources[topic]}.`;
	return `- ${label}: ${kept.finding} — source ${kept.sourceUrl}`;
}

function researchStanding(findings: ProspectFinding[]): string {
	const missing = missingTopics(findings);
	if (missing.length === 0) return 'All five are kept: the approach can be written from them.';
	return `Still researching: ${nameTopics(missing)}. No draft is taken until all five are kept.`;
}

import { researchTopicLabels, researchTopicOrder, type ResearchTopic } from './researchTopics';

/** One thing found about a picked firm, with the page it was read on. */
export type ProspectFinding = { topic: ResearchTopic; finding: string; sourceUrl: string; recordedAt: string };

/** The topics still without a finding, in the order the research runs. */
export function missingTopics(findings: ProspectFinding[]): ResearchTopic[] {
	const kept = new Set(findings.map((finding) => finding.topic));
	return researchTopicOrder.filter((topic) => !kept.has(topic));
}

export function isResearchComplete(findings: ProspectFinding[]): boolean {
	return missingTopics(findings).length === 0;
}

/** The firm's findings in the research's order, each beside its topic, with the gaps left as null. */
export function findingsInOrder(findings: ProspectFinding[]): { topic: ResearchTopic; kept: ProspectFinding | null }[] {
	const byTopic = new Map(findings.map((finding) => [finding.topic, finding]));
	return researchTopicOrder.map((topic) => ({ topic, kept: byTopic.get(topic) ?? null }));
}

/** The topics named in plain words, joined for a sentence: "Who decides and In the news". */
export function nameTopics(topics: ResearchTopic[]): string {
	const labels = topics.map((topic) => researchTopicLabels[topic]);
	if (labels.length <= 1) return labels.join('');
	return `${labels.slice(0, -1).join(', ')} and ${labels[labels.length - 1]}`;
}

/** "3 of 5 found", as a firm's row and a Claude both read it. */
export function researchProgress(findingCount: number): string {
	return `${findingCount} of ${researchTopicOrder.length} found`;
}

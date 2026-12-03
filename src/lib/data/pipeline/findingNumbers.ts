import { noFindingUsed, researchTopicOrder, type ParagraphFinding } from '../prospectResearch/researchTopics';

/** The small number a line of the email carries, pointing at the finding it came from; null for a line from none. */
export function findingNumberOf(finding: ParagraphFinding): number | null {
	if (finding === noFindingUsed) return null;
	return researchTopicOrder.indexOf(finding) + 1;
}

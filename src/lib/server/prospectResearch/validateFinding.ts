import { isResearchTopic, researchLimits, researchTopicOrder, type ResearchTopic } from '$lib/data/prospectResearch/researchTopics';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { researchSourceRefusal } from '$lib/server/clients/researchSourceRefusal';

/** One finding as sent from the site or the connector, before the firm is looked up. */
export type FindingSeed = { companyNumber: string; topic: ResearchTopic; finding: string; sourceUrl: string };

export type FindingFields = { companyNumber: string; topic: string; finding: string; sourceUrl: string };

const nothingKept = 'Nothing was kept.';

/** The finding as sent, the company number in its register form; or the refusal naming the field and its limit. */
export function readFinding(fields: FindingFields): FindingSeed | string {
	const companyNumber = normaliseCompanyNumber(fields.companyNumber);
	const numberRefusal = validateCompanyNumber(companyNumber);
	if (numberRefusal !== null) return numberRefusal;
	if (!isResearchTopic(fields.topic)) return `topic is one of ${researchTopicOrder.join(', ')}. ${nothingKept}`;
	const findingRefusal = findingTextRefusal(fields.finding);
	if (findingRefusal !== null) return findingRefusal;
	const sourceRefusal = researchSourceRefusal('sourceUrl', fields.sourceUrl, researchLimits.longestSourceUrl);
	if (sourceRefusal !== null) return `${sourceRefusal} ${nothingKept}`;
	return { companyNumber, topic: fields.topic, finding: fields.finding, sourceUrl: fields.sourceUrl };
}

function findingTextRefusal(finding: string): string | null {
	if (finding === '') return `finding is needed: say what was found, in a sentence or two. ${nothingKept}`;
	const isTooLong = finding.length > researchLimits.longestFinding;
	if (isTooLong) return `finding is ${finding.length} characters; it holds at most ${researchLimits.longestFinding}. ${nothingKept}`;
	return null;
}

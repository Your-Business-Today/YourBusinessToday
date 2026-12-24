import { approachLimits } from '$lib/data/approaches/approachRules';
import { noFindingUsed, researchTopicOrder } from '$lib/data/prospectResearch/researchTopics';
import { readText, readTextList, textField } from '../actionTypes';
import type { ApproachTextFields } from '$lib/server/approaches/validateApproachDraft';

const findingNames = [...researchTopicOrder, noFindingUsed];

/** The subject, body and paragraphFindings a draft and a redraft both take. */
export const approachTextProperties = {
	subject: textField(`The email’s subject line, at most ${approachLimits.longestSubject} characters`),
	body: textField(`The email’s words as plain text, a blank line between paragraphs, at most ${approachLimits.longestBody} characters`),
	paragraphFindings: {
		type: 'array',
		items: { type: 'string', enum: findingNames },
		description:
			`For each paragraph of the body, in order, the finding that shaped it, whether or not a fact from it is said: one of ${findingNames.join(', ')}. ` +
			'At least two different findings must shape the email, or one when it is given a testRound.'
	}
};

export const approachTextRequired = ['subject', 'body', 'paragraphFindings'];

export const paragraphFindingsNotAList = 'paragraphFindings is a list of finding names, one for each paragraph. Nothing was drafted.';

/** The email's fields as sent; null when paragraphFindings is not a list of words. */
export function emailFieldsSent(input: Record<string, unknown>): ApproachTextFields | null {
	const paragraphFindings = readTextList(input, 'paragraphFindings');
	if (paragraphFindings === null) return null;
	return { subject: readText(input, 'subject'), body: readText(input, 'body'), paragraphFindings };
}

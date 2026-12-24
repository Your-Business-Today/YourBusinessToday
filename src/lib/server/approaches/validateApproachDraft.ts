import { approachLimits } from '$lib/data/approaches/approachRules';
import { approachStyleRefusal } from '$lib/data/approaches/approachStyle';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { fewestFindingsIn, readParagraphFindings } from '$lib/data/approaches/paragraphFindings';
import { noTestLabel, type ApproachTestLabel } from '$lib/data/approaches/approachTestLabel';
import type { ParagraphFinding } from '$lib/data/prospectResearch/researchTopics';

/** The words of an email and the finding each of its paragraphs used. */
export type ApproachText = { subject: string; body: string; paragraphFindings: ParagraphFinding[] };

/** What a Claude or a staff member sends to draft an approach, before the firm's address is read from the picked list. */
export type ApproachWording = ApproachText & { companyNumber: string };

/** The email's fields as they arrive from the form or the connector, nothing checked yet. */
export type ApproachTextFields = { subject: string; body: string; paragraphFindings: string[] };

/** The wording as sent, the company number in its register form; or the refusal naming the field and its limit. */
export function readApproachWording(companyNumber: string, fields: ApproachTextFields, label: ApproachTestLabel = noTestLabel): ApproachWording | string {
	const number = normaliseCompanyNumber(companyNumber);
	const numberRefusal = validateCompanyNumber(number);
	if (numberRefusal !== null) return numberRefusal;
	const text = readApproachText(fields, label, approachStyleRefusal);
	if (typeof text === 'string') return text;
	return { companyNumber: number, ...text };
}

/** The check of how the email reads: a first draft's, or a rewrite's, which may offer a day or a meeting. */
export type StyleCheck = (subject: string, body: string) => string | null;

/** The subject, the body and the finding behind each paragraph, each within its limit and enough findings for its test label; or the refusal. */
export function readApproachText(fields: ApproachTextFields, label: ApproachTestLabel, styleCheck: StyleCheck): ApproachText | string {
	const subjectRefusal = lengthRefusal('subject', fields.subject, approachLimits.longestSubject);
	if (subjectRefusal !== null) return subjectRefusal;
	const bodyRefusal = lengthRefusal('body', fields.body, approachLimits.longestBody);
	if (bodyRefusal !== null) return bodyRefusal;
	const styleRefusal = styleCheck(fields.subject, fields.body);
	if (styleRefusal !== null) return styleRefusal;
	const paragraphFindings = readParagraphFindings(fields.body, fields.paragraphFindings, fewestFindingsIn(label));
	if (typeof paragraphFindings === 'string') return paragraphFindings;
	return { subject: fields.subject, body: fields.body, paragraphFindings };
}

export function lengthRefusal(field: string, value: string, longest: number): string | null {
	const isEmpty = value === '';
	if (isEmpty) return `${field} is needed: the email cannot go without one. Nothing was drafted.`;
	const isTooLong = value.length > longest;
	if (isTooLong) return `${field} is ${value.length} characters; it holds at most ${longest}. Nothing was drafted.`;
	return null;
}

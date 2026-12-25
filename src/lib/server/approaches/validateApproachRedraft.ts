import { isUuid } from '$lib/data/isUuid';
import { redraftStyleRefusal } from '$lib/data/approaches/approachStyle';
import { noTestLabel, type ApproachTestLabel } from '$lib/data/approaches/approachTestLabel';
import { readApproachText, type ApproachText, type ApproachTextFields } from './validateApproachDraft';

/** A Claude's new wording for one email not yet sent. */
export type ApproachRedraft = ApproachText & { approachId: string };

export const notAnApproachId = 'approachId is the draft’s id, as read_pipeline for the firm or the prompt copied from its card gives it. Nothing was changed.';

/** The new wording as sent; or the refusal naming the field and its limit. */
export function readApproachRedraft(approachId: string, fields: ApproachTextFields, label: ApproachTestLabel = noTestLabel): ApproachRedraft | string {
	if (!isUuid(approachId)) return notAnApproachId;
	const text = readApproachText(fields, label, redraftStyleRefusal);
	if (typeof text === 'string') return text;
	return { approachId, ...text };
}

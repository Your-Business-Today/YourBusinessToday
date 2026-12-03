import { approachLimits } from '$lib/data/approaches/approachRules';
import { isUuid } from '$lib/data/isUuid';
import { lengthRefusal } from './validateApproachDraft';

/** A Claude's new wording for one draft in the open batch. */
export type ApproachRedraft = { approachId: string; subject: string; body: string };

export const notAnApproachId = 'approachId is the draft’s id, as list_approaches_to_redraft or the copied prompt gives it. Nothing was changed.';

/** The new wording as sent; or the refusal naming the field and its limit. */
export function readApproachRedraft(approachId: string, subject: string, body: string): ApproachRedraft | string {
	if (!isUuid(approachId)) return notAnApproachId;
	const subjectRefusal = lengthRefusal('subject', subject, approachLimits.longestSubject);
	if (subjectRefusal !== null) return subjectRefusal;
	const bodyRefusal = lengthRefusal('body', body, approachLimits.longestBody);
	if (bodyRefusal !== null) return bodyRefusal;
	return { approachId, subject, body };
}

/** A reviewer's note of what should change, which may be left blank; or the refusal naming its limit. */
export function readRedraftNote(note: string): string | null | { refusal: string } {
	const trimmed = note.trim();
	if (trimmed === '') return null;
	const isTooLong = trimmed.length > approachLimits.longestRedraftNote;
	if (isTooLong) return { refusal: `The note is ${trimmed.length} characters; it holds at most ${approachLimits.longestRedraftNote}. Nothing was asked.` };
	return trimmed;
}

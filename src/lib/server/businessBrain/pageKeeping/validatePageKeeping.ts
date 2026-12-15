import { pageKeepingLimits } from '$lib/data/businessBrainPageKeeping';
import { validateRecordId } from '$lib/data/isUuid';
import { trimmedText } from '$lib/data/trimmedText';
import { lengthRefusal } from '../businessBrainFieldRefusals';

/** A page said to read right today, and the role that owns it when one is named. */
export type PageCheckGiven = { pageId: string; ownerRole: string | null };

/** A page to retire, and the page that took its knowledge in when it was folded into one. */
export type PageRetirementGiven = { pageId: string; foldedIntoPageId: string | null };

/** The check as given, or a sentence naming the value that does not fit its column. */
export function validatePageCheck(input: Record<string, unknown>): PageCheckGiven | string {
	const pageId = trimmedText(input.pageId);
	const idRefusal = validateRecordId('pageId', pageId);
	if (idRefusal !== null) return idRefusal;
	const ownerRole = trimmedText(input.ownerRole);
	const roleRefusal = lengthRefusal('ownerRole', ownerRole, pageKeepingLimits.longestOwnerRole, false);
	if (roleRefusal !== null) return roleRefusal;
	return { pageId, ownerRole: ownerRole === '' ? null : ownerRole };
}

/** The retirement as given, or a sentence naming the value that does not fit. */
export function validatePageRetirement(input: Record<string, unknown>): PageRetirementGiven | string {
	const pageId = trimmedText(input.pageId);
	const idRefusal = validateRecordId('pageId', pageId);
	if (idRefusal !== null) return idRefusal;
	const foldedIntoPageId = trimmedText(input.foldedIntoPageId);
	if (foldedIntoPageId === '') return { pageId, foldedIntoPageId: null };
	const foldedRefusal = validateRecordId('foldedIntoPageId', foldedIntoPageId);
	if (foldedRefusal !== null) return foldedRefusal;
	return { pageId, foldedIntoPageId };
}

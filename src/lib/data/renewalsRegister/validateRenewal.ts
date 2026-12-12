import { isCalendarDate } from '$lib/data/calendarDate';
import { isUuid } from '$lib/data/isUuid';

/** What is typed when a row is renewed: the row, its new expiry, and an owner or document where they change. */
export type RenewalDraft = { entryId: string; expiresOn: string; owner: string; documentId: string | null };

function textOf(input: Record<string, unknown>, field: string): string {
	return String(input[field] ?? '').trim();
}

/** The renewal as typed, or a refusal naming the field: nothing is guessed. */
export function validateRenewal(input: Record<string, unknown>): RenewalDraft | string {
	const [entryId, expiresOn, owner, documentId] = ['entryId', 'expiresOn', 'owner', 'documentId'].map((field) => textOf(input, field));
	if (!isUuid(entryId)) return 'entryId is the id of the row being renewed, as read_renewals_register gives it.';
	if (!isCalendarDate(expiresOn)) return 'expiresOn is the day the renewal expires, as YYYY-MM-DD.';
	if (documentId !== '' && !isUuid(documentId)) return 'documentId is an organisation document id, or left empty.';
	return { entryId, expiresOn, owner, documentId: documentId === '' ? null : documentId };
}

export const renewedAlready = 'That row was renewed already: renew the row that replaced it.';

/** Why a row cannot be renewed with that expiry, or nothing when it can. */
export function renewalRefusal(renewed: { expiresOn: string; isCleared: boolean; isRenewed: boolean }, expiresOn: string): string {
	if (renewed.isCleared) return 'That row was cleared from the register: add the thing again as a new row.';
	if (renewed.isRenewed) return renewedAlready;
	if (expiresOn <= renewed.expiresOn) return `expiresOn must be after the day the row it renews expires, ${renewed.expiresOn}.`;
	return '';
}

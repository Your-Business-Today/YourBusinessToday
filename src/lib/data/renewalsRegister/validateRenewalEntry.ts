import { isCalendarDate } from '$lib/data/calendarDate';
import { isUuid } from '$lib/data/isUuid';
import { ourHolder, renewalEntryLimits, renewalHolders, renewalKinds, type RenewalHolder, type RenewalKind } from './renewalEntryRules';
import type { RenewalEntryDraft } from './renewalEntry';

const { longestTitle, longestSupplierName } = renewalEntryLimits;

function isChoiceOf<Choice extends string>(choices: readonly Choice[], value: string): value is Choice {
	return (choices as readonly string[]).includes(value);
}

function textOf(input: Record<string, unknown>, field: string): string {
	return String(input[field] ?? '').trim();
}

function supplierRefusal(holder: RenewalHolder, supplierName: string): string {
	const isOurs = holder === ourHolder;
	if (isOurs && supplierName !== '') return 'supplierName is left empty when the row is ours.';
	if (!isOurs && supplierName === '') return "supplierName names the supplier whose it is, when it is a supplier's.";
	if (supplierName.length > longestSupplierName) return `supplierName is at most ${longestSupplierName} characters.`;
	return '';
}

/** A register row as typed, or a refusal naming the field and what it accepts: nothing is trimmed to fit or guessed. */
export function validateRenewalEntry(input: Record<string, unknown>): RenewalEntryDraft | string {
	const [kind, title, holder, supplierName, expiresOn, owner, documentId] = ['kind', 'title', 'holder', 'supplierName', 'expiresOn', 'owner', 'documentId'].map((field) => textOf(input, field));
	if (!isChoiceOf<RenewalKind>(renewalKinds, kind)) return `kind must be one of ${renewalKinds.join(', ')}.`;
	if (title === '' || title.length > longestTitle) return `title is between 1 and ${longestTitle} characters: the policy, scheme, registration or product.`;
	if (!isChoiceOf<RenewalHolder>(renewalHolders, holder)) return `holder must be one of ${renewalHolders.join(', ')}.`;
	const refusal = supplierRefusal(holder, supplierName);
	if (refusal !== '') return refusal;
	if (!isCalendarDate(expiresOn)) return 'expiresOn is the day it expires, as YYYY-MM-DD.';
	if (owner === '') return 'owner names the person on the organisation who keeps it up to date.';
	if (documentId !== '' && !isUuid(documentId)) return 'documentId is an organisation document id, or left empty.';
	return { kind, title, holder, supplierName, expiresOn, owner, documentId: documentId === '' ? null : documentId };
}

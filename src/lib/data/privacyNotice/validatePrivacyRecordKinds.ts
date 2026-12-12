import { privacyRecordKinds, privacyRecordLimits, type PrivacyRecordKind, type PrivacyRecordKindEntry } from './privacyRecordKinds';

const { longestRetention, longestSharedWith } = privacyRecordLimits;

function isRecordKind(value: unknown): value is PrivacyRecordKind {
	return (privacyRecordKinds as readonly unknown[]).includes(value);
}

function entryOf(given: Record<string, unknown>): PrivacyRecordKindEntry | string {
	const { recordKind, isKept } = given;
	const [retention, sharedWith] = [String(given.retention ?? '').trim(), String(given.sharedWith ?? '').trim()];
	if (!isRecordKind(recordKind)) return `recordKind must be one of ${privacyRecordKinds.join(', ')}.`;
	if (typeof isKept !== 'boolean') return `isKept for ${recordKind} must be true or false.`;
	if (retention.length > longestRetention) return `retention for ${recordKind} is at most ${longestRetention} characters.`;
	if (sharedWith.length > longestSharedWith) return `sharedWith for ${recordKind} is at most ${longestSharedWith} characters.`;
	return { recordKind, isKept, retention, sharedWith };
}

/** The kinds of record as told, one entry per kind at most, or a refusal naming the kind and field: nothing is cut to fit. */
export function validatePrivacyRecordKinds(given: unknown): PrivacyRecordKindEntry[] | string {
	const isListOfObjects = Array.isArray(given) && given.length > 0 && given.every((item) => typeof item === 'object' && item !== null);
	if (!isListOfObjects) return 'recordKinds is a list of kinds, each with recordKind, isKept, retention and sharedWith.';
	const entries: PrivacyRecordKindEntry[] = [];
	for (const item of given as Record<string, unknown>[]) {
		const entry = entryOf(item);
		if (typeof entry === 'string') return entry;
		if (entries.some((kept) => kept.recordKind === entry.recordKind)) return `recordKinds names ${entry.recordKind} more than once.`;
		entries.push(entry);
	}
	return entries;
}

/** The kinds of record as the site's form sends them: a tick, a retention and a sharing per kind. */
export function recordKindsFromForm(form: FormData): Record<string, unknown>[] {
	return privacyRecordKinds.map((recordKind) => ({
		recordKind,
		isKept: form.get(`isKept:${recordKind}`) !== null,
		retention: String(form.get(`retention:${recordKind}`) ?? ''),
		sharedWith: String(form.get(`sharedWith:${recordKind}`) ?? '')
	}));
}

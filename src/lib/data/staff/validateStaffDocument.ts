import { isChoiceOf } from '$lib/data/choiceOf';
import { checkNamedFields, checkRequiredWords, isWholeNumberWithin, type FieldCheck } from '$lib/data/fieldChecks';
import { staffDocumentKinds, staffDocumentTypes, staffLimits as limits } from './staffRules';
import { staffDocumentRefusals as refusals } from './staffRefusals';
import type { StaffDocumentGiven } from './staffDocument';

type DocumentField = keyof StaffDocumentGiven;

const documentFields: DocumentField[] = ['kind', 'title', 'filename', 'mimeType', 'byteCount'];

function checkChoice(choices: readonly string[], refusal: string) {
	return (value: unknown): FieldCheck<string> => {
		const choice = typeof value === 'string' ? value.trim() : '';
		if (!isChoiceOf(choices, choice)) return { refusal };
		return { value: choice };
	};
}

function checkByteCount(value: unknown): FieldCheck<number> {
	const byteCount = typeof value === 'string' ? Number(value) : value;
	if (!isWholeNumberWithin(byteCount, 1, limits.largestDocumentBytes)) return { refusal: refusals.tooLarge };
	return { value: byteCount };
}

const checks: Record<DocumentField, (value: unknown) => FieldCheck<unknown>> = {
	kind: checkChoice(staffDocumentKinds, refusals.kind),
	title: (value) => checkRequiredWords(value, limits.documentTitle, refusals.title),
	filename: (value) => checkRequiredWords(value, limits.filename, refusals.filename),
	mimeType: checkChoice(staffDocumentTypes, refusals.mimeType),
	byteCount: checkByteCount
};

/** A document as described, each field against its column, or the refusal naming the first that does not fit. */
export function validateStaffDocument(input: Record<string, unknown>): StaffDocumentGiven | string {
	const checked = checkNamedFields(input, documentFields, checks);
	if (typeof checked === 'string') return checked;
	return checked as StaffDocumentGiven;
}

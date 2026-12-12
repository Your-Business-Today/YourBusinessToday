import { isChoiceOf } from '$lib/data/choiceOf';
import { isUuid } from '$lib/data/isUuid';
import { checkNamedFields, checkRequiredWords, type FieldCheck } from '$lib/data/fieldChecks';
import { checkRequiredDate, checkYesOrNo } from '$lib/data/dateAndNumberChecks';
import { absenceKinds, absenceLimits, type AbsenceKind } from './absenceRules';
import { absenceRefusals as refusals } from './absenceRefusals';

/** An absence as given, before it is set against the person's record. */
export type AbsenceGiven = {
	kind: AbsenceKind;
	firstDay: string;
	lastDay: string;
	isSelfCertified: boolean;
	fitNoteDocumentId: string | null;
};

function checkKind(value: unknown): FieldCheck<string> {
	if (typeof value !== 'string' || !isChoiceOf(absenceKinds, value)) return { refusal: refusals.kind };
	return { value };
}

function checkFitNote(value: unknown): FieldCheck<string | null> {
	const isLeftOut = value === undefined || value === null || value === '';
	if (isLeftOut) return { value: null };
	if (typeof value !== 'string' || !isUuid(value)) return { refusal: refusals.fitNoteDocumentId };
	return { value };
}

/** An absence as given, every field against its column, or a refusal naming the field; nothing is repaired. */
export function validateAbsence(input: Record<string, unknown>): AbsenceGiven | string {
	const checked = checkNamedFields(input, ['kind', 'firstDay', 'lastDay', 'isSelfCertified', 'fitNoteDocumentId'], {
		kind: checkKind,
		firstDay: (value) => checkRequiredDate(value, 'firstDay'),
		lastDay: (value) => checkRequiredDate(value, 'lastDay'),
		isSelfCertified: (value) => checkYesOrNo(value ?? false, refusals.isSelfCertified),
		fitNoteDocumentId: checkFitNote
	});
	if (typeof checked === 'string') return checked;
	const given = checked as AbsenceGiven;
	if (given.lastDay < given.firstDay) return refusals.lastBeforeFirst;
	return given;
}

/** An absence to take off the record, and why. */
export type AbsenceRemoval = { absenceId: string; reason: string };

/** Which absence comes off the record and why, or a refusal naming the field. */
export function validateAbsenceRemoval(input: Record<string, unknown>): AbsenceRemoval | string {
	const checked = checkNamedFields(input, ['absenceId', 'reason'], {
		absenceId: (value) => (typeof value === 'string' && isUuid(value) ? { value } : { refusal: refusals.absenceId }),
		reason: (value) => checkRequiredWords(value, absenceLimits.reason, refusals.reason)
	});
	if (typeof checked === 'string') return checked;
	return checked as AbsenceRemoval;
}

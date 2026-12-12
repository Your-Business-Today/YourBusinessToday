import { absenceKinds, absenceLimits as limits } from './absenceRules';

/** Why an absence is refused, each naming its field or the rule it breaks. */
export const absenceRefusals = {
	kind: `kind must be one of ${absenceKinds.join(', ')}.`,
	isSelfCertified: 'isSelfCertified is true when the person signed their own sickness note, false otherwise.',
	fitNoteDocumentId: 'fitNoteDocumentId is the id of a fit note kept on their record, as read_staff_member gives it.',
	lastBeforeFirst: 'lastDay cannot be before firstDay.',
	reason: `reason is required, at most ${limits.reason} characters.`,
	absenceId: 'absenceId is the id of an absence, as read_staff_absence gives it.',
	notTheirsToRecord: 'Only the person themselves, their line manager or a sitting director records their absence.',
	notTheirsToRemove: 'Only their line manager or a sitting director takes an absence off the record.',
	needsFitNote: `Sickness that runs past ${limits.longestSelfCertifiedDays} days needs its fit note kept on the record first: add it under Documents, then give its id.`,
	notAFitNote: 'That document is not a fit note kept on this person’s record.',
	outsideEmployment: 'The days fall before they started or after they leave.',
	clashes: 'They already have absence recorded on some of those days.',
	noSuchAbsence: 'No absence of that id is on a record you can read.'
} as const;

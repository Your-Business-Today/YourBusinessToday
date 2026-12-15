import type { ArchivedRightToWorkCheck } from './archivedRightToWorkCheck';

/** How long before time-limited permission runs out the portal followed it up. */
export const followUpDaysBeforeExpiry = 70;

/** The words the register put on an employee checked after their first day. */
export const lateCheckWords = 'Late check, no statutory excuse for the period before this date';

/** A query or a fail: the person was not to start. */
export const isDoNotStart = (check: ArchivedRightToWorkCheck): boolean => !check.isPass;

const hasAllThreeConfirmations = (check: ArchivedRightToWorkCheck): boolean =>
	check.isDocumentGenuine && check.isLikenessConfirmed && check.isPermittedToDoTheWork;

/** A pass with all three confirmations and a named checker: the check that gives the statutory excuse. */
export const isCleared = (check: ArchivedRightToWorkCheck): boolean =>
	check.isPass && hasAllThreeConfirmations(check) && check.checkedByName !== '';

/** An employee checked after the day they were engaged from. */
export const isLate = (check: ArchivedRightToWorkCheck): boolean =>
	check.isEmployee && check.engagedSince !== '' && check.checkedOn > check.engagedSince;

const gapReadings: [string, (check: ArchivedRightToWorkCheck) => boolean][] = [
	['no checker named', (check) => check.checkedByName === ''],
	['no date of check', (check) => check.checkedOn === ''],
	['document not confirmed genuine', (check) => !check.isDocumentGenuine],
	['likeness not confirmed', (check) => !check.isLikenessConfirmed],
	['permission to do this work not confirmed', (check) => !check.isPermittedToDoTheWork],
	['evidence not filed', (check) => !check.isEvidenceFiled],
	['no share code or IDSP reference', (check) => check.needsAReference && !check.hasReference]
];

/** What was still missing from a check, in the register's words; a do-not-start has nothing left to finish. */
export function gapsIn(check: ArchivedRightToWorkCheck): string[] {
	if (isDoNotStart(check)) return [];
	return gapReadings.filter(([, isMissing]) => isMissing(check)).map(([words]) => words);
}

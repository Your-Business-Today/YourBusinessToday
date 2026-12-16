/** What every fact the trust and security page reads shares: its evidence, the day it was checked and when it lapses. */
export type CheckedFactParts = { evidenceAddress: string | null; lastCheckedOn: string; lapsesOn: string | null };

export const checkedFactLimits = { longestEvidenceAddress: 500 } as const;

const isoDate = /^\d{4}-\d{2}-\d{2}$/;
const webAddress = /^https:\/\/\S+$/;

export const checkedFactRefusals = {
	evidenceNotAnAddress: 'The evidence must be an https:// web address.',
	evidenceTooLong: `The evidence address can be at most ${checkedFactLimits.longestEvidenceAddress} characters.`,
	checkedOnNotADate: 'The day it was last checked must be a date, as YYYY-MM-DD.',
	lapsesOnNotADate: 'The day it lapses must be a date, as YYYY-MM-DD, or left out.',
	lapsesBeforeChecked: 'A fact cannot lapse before the day it was checked.'
} as const;

/** The evidence and dates checked against their columns, or the sentence saying which does not fit. */
export function validateCheckedFactParts(evidence: string, lastCheckedOn: string, lapses: string): CheckedFactParts | string {
	if (evidence !== '' && !webAddress.test(evidence)) return checkedFactRefusals.evidenceNotAnAddress;
	if (evidence.length > checkedFactLimits.longestEvidenceAddress) return checkedFactRefusals.evidenceTooLong;
	if (!isoDate.test(lastCheckedOn)) return checkedFactRefusals.checkedOnNotADate;
	if (lapses !== '' && !isoDate.test(lapses)) return checkedFactRefusals.lapsesOnNotADate;
	if (lapses !== '' && lapses < lastCheckedOn) return checkedFactRefusals.lapsesBeforeChecked;
	const evidenceAddress = evidence === '' ? null : evidence;
	const lapsesOn = lapses === '' ? null : lapses;
	return { evidenceAddress, lastCheckedOn, lapsesOn };
}

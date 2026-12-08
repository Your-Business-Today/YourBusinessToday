import { isTrustFactKey, everyTrustFactKey } from './trustFactKeys';
import type { TrustFact } from './trustFact';

/** The limits of trust_facts (0333), stated once for the form, the connector and the migration. */
export const trustFactLimits = {
	longestStatement: 400,
	longestEvidenceAddress: 500
} as const;

export const trustFactFields = {
	key: 'key',
	statement: 'statement',
	evidenceAddress: 'evidenceAddress',
	lastCheckedOn: 'lastCheckedOn',
	lapsesOn: 'lapsesOn'
} as const;

const isoDate = /^\d{4}-\d{2}-\d{2}$/;
const webAddress = /^https:\/\/\S+$/;

export const trustFactRefusals = {
	keyUnknown: `The fact must be one of: ${everyTrustFactKey.join(', ')}.`,
	statementMissing: 'Say what the fact is.',
	statementTooLong: `The statement can be at most ${trustFactLimits.longestStatement} characters.`,
	evidenceNotAnAddress: 'The evidence must be an https:// web address.',
	evidenceTooLong: `The evidence address can be at most ${trustFactLimits.longestEvidenceAddress} characters.`,
	checkedOnNotADate: 'The day it was last checked must be a date, as YYYY-MM-DD.',
	lapsesOnNotADate: 'The day it lapses must be a date, as YYYY-MM-DD, or left out.',
	lapsesBeforeChecked: 'A fact cannot lapse before the day it was checked.'
} as const;

/** The fact checked against its columns, or the sentence saying which part does not fit. Nothing is cut to fit. */
export function validateTrustFact(given: Record<string, string>): TrustFact | string {
	const key = (given[trustFactFields.key] ?? '').trim();
	const statement = (given[trustFactFields.statement] ?? '').trim();
	const evidence = (given[trustFactFields.evidenceAddress] ?? '').trim();
	const lastCheckedOn = (given[trustFactFields.lastCheckedOn] ?? '').trim();
	const lapses = (given[trustFactFields.lapsesOn] ?? '').trim();
	if (!isTrustFactKey(key)) return trustFactRefusals.keyUnknown;
	if (statement === '') return trustFactRefusals.statementMissing;
	if (statement.length > trustFactLimits.longestStatement) return trustFactRefusals.statementTooLong;
	if (evidence !== '' && !webAddress.test(evidence)) return trustFactRefusals.evidenceNotAnAddress;
	if (evidence.length > trustFactLimits.longestEvidenceAddress) return trustFactRefusals.evidenceTooLong;
	if (!isoDate.test(lastCheckedOn)) return trustFactRefusals.checkedOnNotADate;
	if (lapses !== '' && !isoDate.test(lapses)) return trustFactRefusals.lapsesOnNotADate;
	if (lapses !== '' && lapses < lastCheckedOn) return trustFactRefusals.lapsesBeforeChecked;
	const evidenceAddress = evidence === '' ? null : evidence;
	const lapsesOn = lapses === '' ? null : lapses;
	return { key, statement, evidenceAddress, lastCheckedOn, lapsesOn };
}

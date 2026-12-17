import { isTrustFactKey, everyTrustFactKey } from './trustFactKeys';
import type { TrustFact } from './trustFact';
import { checkedFactLimits, checkedFactRefusals, validateCheckedFactParts } from './checkedFactRules';

/** The limits of trust_facts (0333), stated once for the form, the connector and the migration. */
export const trustFactLimits = {
	longestStatement: 400,
	...checkedFactLimits
} as const;

export const trustFactFields = {
	key: 'key',
	statement: 'statement',
	evidenceAddress: 'evidenceAddress',
	lastCheckedOn: 'lastCheckedOn',
	lapsesOn: 'lapsesOn'
} as const;

export const trustFactRefusals = {
	keyUnknown: `The fact must be one of: ${everyTrustFactKey.join(', ')}.`,
	statementMissing: 'Say what the fact is.',
	statementTooLong: `The statement can be at most ${trustFactLimits.longestStatement} characters.`,
	...checkedFactRefusals
} as const;

/** The fact checked against its columns, or the sentence saying which part does not fit. Nothing is cut to fit. */
export function validateTrustFact(given: Record<string, string>): TrustFact | string {
	const key = (given[trustFactFields.key] ?? '').trim();
	const statement = (given[trustFactFields.statement] ?? '').trim();
	if (!isTrustFactKey(key)) return trustFactRefusals.keyUnknown;
	if (statement === '') return trustFactRefusals.statementMissing;
	if (statement.length > trustFactLimits.longestStatement) return trustFactRefusals.statementTooLong;
	const parts = validateCheckedFactParts(
		(given[trustFactFields.evidenceAddress] ?? '').trim(),
		(given[trustFactFields.lastCheckedOn] ?? '').trim(),
		(given[trustFactFields.lapsesOn] ?? '').trim()
	);
	if (typeof parts === 'string') return parts;
	return { key, statement, ...parts };
}

import { privacyRecordKinds, privacyRecordLimits } from '$lib/data/privacyNotice/privacyRecordKinds';
import { objectSchema, textField } from '../actionTypes';

const recordKindEntry = objectSchema(
	{
		recordKind: { type: 'string', enum: [...privacyRecordKinds], description: 'Which kind of personal data record' },
		isKept: { type: 'boolean', description: 'Whether the organisation keeps records of this kind' },
		retention: textField(`How long it keeps them, in its words, at most ${privacyRecordLimits.longestRetention} characters`),
		sharedWith: textField(`Whom it shares them with, in its words, at most ${privacyRecordLimits.longestSharedWith} characters`)
	},
	['recordKind', 'isKept']
);

export const recordKindsField = {
	type: 'array',
	items: recordKindEntry,
	description: 'The kinds of record to set, each at most once; a kind left out keeps what was said of it before'
};

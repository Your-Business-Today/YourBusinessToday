import { formatUkDateTime } from '$lib/data/britishDate';
import {
	callLengthInWords,
	describeReceptionistMinutes,
	entryInWords,
	entryMinutesInWords
} from '$lib/data/receptionistMinutes/describeReceptionistMinutes';
import type { MinuteEntry, ReceptionistMinutes } from '$lib/data/receptionistMinutes/receptionistMinutes';

function describeEntry(entry: MinuteEntry): string {
	const length = callLengthInWords(entry.callSeconds);
	const call = length === '' ? '' : `, a call of ${length}`;
	return `- ${formatUkDateTime(entry.recordedAt)}: ${entryInWords(entry)}${call}, ${entryMinutesInWords(entry.minutes)}`;
}

export function describeMinutes(minutes: ReceptionistMinutes): string {
	const words = describeReceptionistMinutes(minutes);
	const { entries } = minutes;
	const ledger = entries.length === 0 ? ['No minutes have been bought or used yet.'] : ['Latest entries:', ...entries.map(describeEntry)];
	return [`${minutes.organisationName}: ${words.headline}.`, words.buying, words.atNone, ...ledger].join('\n');
}

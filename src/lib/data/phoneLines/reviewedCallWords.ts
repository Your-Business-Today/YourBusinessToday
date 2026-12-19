/** The call details the voice agent noted on a call, as the call log keeps them. */
export type CallDetails = Record<string, unknown>;

const callerTurn = 'User:';
const longestLine = 140;
const ellipsis = '…';
const runOfSpace = /\s+/g;

/** One call detail as text: a word or a flag as the agent noted it, or empty when it noted none. */
export function detailOf(details: CallDetails, field: string): string {
	const value = details[field];
	if (value === undefined || value === null) return '';
	return String(value);
}

/** Every line the caller said, in order, as the voice agent's transcript marks their turns. */
export function saidOf(transcript: string): string[] {
	const callerTurns = transcript.split('\n').filter((line) => line.startsWith(callerTurn));
	const said = callerTurns.map((line) => line.slice(callerTurn.length).trim());
	return said.filter((line) => line !== '');
}

/** The text on one line, cut with an ellipsis where it runs past what a line of the review holds. */
export function oneLine(text: string): string {
	const flattened = text.replace(runOfSpace, ' ').trim();
	if (flattened.length <= longestLine) return flattened;
	return flattened.slice(0, longestLine - 1).trimEnd() + ellipsis;
}

function whoExtras(details: CallDetails): string[] {
	const askedFor = detailOf(details, 'asked_for');
	const siteOrProperty = detailOf(details, 'site_or_property');
	const extras = askedFor === '' ? [] : [`asked for ${askedFor}`];
	return siteOrProperty === '' ? extras : [...extras, siteOrProperty];
}

/** Who rang, as the agent heard it: "Lisa, Victoria Plumbing (64 Ravenswood Avenue)", or empty when it noted nobody. */
export function whoCalled(details: CallDetails): string {
	const names = [detailOf(details, 'caller_name'), detailOf(details, 'caller_company')].filter((name) => name !== '');
	const extras = whoExtras(details);
	const askedFor = detailOf(details, 'asked_for');
	if (names.length === 0 && askedFor === '') return '';
	const who = names.length === 0 ? 'Caller' : names.join(', ');
	return extras.length === 0 ? who : `${who} (${extras.join('; ')})`;
}

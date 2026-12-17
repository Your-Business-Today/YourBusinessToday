import type { PageAsSeen, SeenText } from '../seen/pageAsSeen';

const valuesThatAreNotWords = /\b(undefined|NaN|null)\b|\[object Object\]|Invalid Date/;
const identifier = /^[a-z]+(_[a-z0-9]+)+$/;
const recordId = /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i;
const machineTime = /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/;
const edgePunctuation = /^[^\p{L}\p{N}_]+|[^\p{L}\p{N}_]+$/gu;

/** Words the page shows that were written for the code and not for a person: a missing value, a column name, an id, a machine's time. */
export function wordsFromTheCode(seen: PageAsSeen): string[] {
	return seen.texts.flatMap(codeWordsIn).map((found) => `The page shows "${found}", which is the code's word and not a person's.`);
}

/** A name the page sets as code, such as a cookie's, is shown on purpose; a missing value is a fault wherever it shows. */
function codeWordsIn({ words, isShownAsCode }: SeenText): string[] {
	const patterns = [valuesThatAreNotWords, recordId, machineTime];
	const matched = patterns.flatMap((pattern) => pattern.exec(words)?.[0] ?? []);
	if (isShownAsCode) return matched;
	return [...matched, ...identifiersIn(words)];
}

/** An email address or a web address may hold an underscore; a word standing alone with one is a column or a key. */
function identifiersIn(words: string): string[] {
	return words.split(' ').map((word) => word.replace(edgePunctuation, '')).filter((word) => identifier.test(word));
}

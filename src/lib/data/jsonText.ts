import { isPlainObject, type PlainObject } from './plainObject';

/** What the text holds as JSON, or null when it is not JSON at all. */
export function parsedJsonOrNull(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return null;
	}
}

/** The object of named values the text holds as JSON, or null when it holds anything else. */
export function parsedObjectOrNull(text: string): PlainObject | null {
	const parsed = parsedJsonOrNull(text);
	return isPlainObject(parsed) ? parsed : null;
}

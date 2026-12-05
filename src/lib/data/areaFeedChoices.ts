const isoDateShape = /^\d{4}-\d{2}-\d{2}$/;

export const feedSinceRefusal = 'A date to start from is written YYYY-MM-DD.';

/** Why the date cannot be used, or null when it reads as a date; the query never sees anything else. */
export function validateFeedSince(since: string | null): string | null {
	if (since === null || isoDateShape.test(since)) return null;
	return feedSinceRefusal;
}

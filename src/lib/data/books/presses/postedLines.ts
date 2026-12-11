/** The form field a draft invoice posts its lines in, as one, the way the Billing tab posts a schedule. */
export const postedLinesField = 'lines';

/**
 * The lines the form posted, as create_invoice takes them, or the text as it came when it is not a list, so the
 * action refuses it by name rather than the page guessing at it.
 */
export function readPostedLines(posted: FormDataEntryValue | null): unknown {
	if (typeof posted !== 'string') return posted;
	try {
		return JSON.parse(posted);
	} catch {
		return posted;
	}
}

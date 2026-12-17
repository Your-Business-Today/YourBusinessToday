const publishWords = { yes: 'true', no: 'false' } as const;

/** Publish or withdraw: true or false from the connector, or the word from the page's press. Null when it is neither. */
export function validatePublishing(given: unknown): boolean | null {
	if (typeof given === 'boolean') return given;
	if (given === publishWords.yes) return true;
	if (given === publishWords.no) return false;
	return null;
}

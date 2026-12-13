const factorIdShape = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The authenticator app being added, as the form carries it back, or null when it is not an id at all. */
export function readFactorId(value: string): string | null {
	return factorIdShape.test(value) ? value : null;
}

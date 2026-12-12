const quoteFields = ['title', 'preparedOn', 'validUntil', 'introduction', 'terms'] as const;

/** The quote form as the command reads it: its fields as typed, and its lines from the list the form sends whole. */
export function quoteFormInputOf(formData: FormData, clientId: string): Record<string, unknown> {
	const fields = Object.fromEntries(quoteFields.map((field) => [field, String(formData.get(field) ?? '')]));
	return { ...fields, clientId, lines: linesOf(formData.get('lines')) };
}

function linesOf(given: FormDataEntryValue | null): unknown {
	try {
		return JSON.parse(String(given ?? ''));
	} catch {
		return null;
	}
}

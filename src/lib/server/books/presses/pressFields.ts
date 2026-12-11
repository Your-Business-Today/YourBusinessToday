const leftOut = '';

/**
 * The named fields as the person typed them, each left out when the box was empty so the action keeps or fills in its
 * own; nothing is trimmed, rounded or turned into another value, so the action checks exactly what was typed.
 */
export function typedFieldsOf(form: FormData, names: readonly string[]): Record<string, string> {
	const typed = names.map((name) => [name, String(form.get(name) ?? leftOut)] as const);
	return Object.fromEntries(typed.filter(([, value]) => value !== leftOut));
}

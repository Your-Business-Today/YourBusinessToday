const leftOut = '';

/**
 * The named fields as the person typed them, each left out when the box was empty so the action keeps or fills in its
 * own; nothing is trimmed, rounded or turned into another value, so the action checks exactly what was typed.
 */
export function typedFieldsOf(form: FormData, names: readonly string[]): Record<string, string> {
	const typed = names.map((name) => [name, String(form.get(name) ?? leftOut)] as const);
	return Object.fromEntries(typed.filter(([, value]) => value !== leftOut));
}

/** The named fields exactly as the form holds them, an emptied box sent empty, so a change clears what the person cleared. */
export function writtenFieldsOf(form: FormData, names: readonly string[]): Record<string, string> {
	return Object.fromEntries(names.map((name) => [name, String(form.get(name) ?? leftOut)] as const));
}

const tickedValue = 'on';

/** The boxes the person ticked, each as true, and those left unticked left out, as the actions take a yes they were not given. */
export function tickedFieldsOf(form: FormData, names: readonly string[]): Record<string, true> {
	const ticked = names.filter((name) => form.get(name) === tickedValue);
	return Object.fromEntries(ticked.map((name) => [name, true] as const));
}

/** A field the person may empty to mean none, sent as null so a change clears it rather than keeping what was there. */
export function emptiedAsNoneOf(form: FormData, name: string): string | null {
	const typed = String(form.get(name) ?? leftOut);
	if (typed === leftOut) return null;
	return typed;
}

const wholeNumber = /^\d+$/;

/** The named fields as typed, a box holding only digits sent as the whole number it is, so an action that counts takes it. */
export function countedFieldsOf(form: FormData, names: readonly string[]): Record<string, string | number> {
	const typed = Object.entries(typedFieldsOf(form, names));
	return Object.fromEntries(typed.map(([name, value]) => [name, wholeNumber.test(value) ? Number(value) : value] as const));
}

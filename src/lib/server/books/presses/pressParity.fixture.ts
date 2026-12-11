import { booksActions } from '$lib/server/mcp/actions/booksActions';
import type { BooksPressDefinition } from './booksPress';

type Schema = { properties?: Record<string, Schema> };

/** Every name the fields send, nested ones as their path, that the schema does not take. */
function namesNotTaken(fields: Record<string, unknown>, schema: Schema, path = ''): string[] {
	const taken = schema.properties ?? {};
	return Object.entries(fields).flatMap(([name, value]) => {
		const inner = taken[name];
		if (inner === undefined) return [`${path}${name}`];
		const isNested = typeof value === 'object' && value !== null && !Array.isArray(value);
		return isNested ? namesNotTaken(value as Record<string, unknown>, inner, `${path}${name}.`) : [];
	});
}

/** Whether the press's action writes, and every field the press sends from the form that the action does not take. */
export function pressParityOf(press: BooksPressDefinition, form: FormData, params: Partial<Record<string, string>> = {}) {
	const action = booksActions.find((candidate) => candidate.name === press.actionName);
	const schema = (action?.inputSchema ?? {}) as Schema;
	const fields = press.fieldsOf(form, params);
	const unread = typeof fields === 'string' ? [fields] : namesNotTaken(fields, schema);
	return { isWrite: action?.isWrite, namesNotTaken: unread };
}

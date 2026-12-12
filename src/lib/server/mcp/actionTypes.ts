import type { McpCaller } from './resolveMcpCaller';
import type { McpToolAnswer } from './mcpContent';
import type { OrganisationModule } from '$lib/data/organisationModules';

export type ActionArea =
	| 'account'
	| 'boardroom'
	| 'books'
	| 'brand'
	| 'business_brain'
	| 'chat'
	| 'clients'
	| 'news'
	| 'organisations'
	| 'patches'
	| 'projects'
	| 'goals'
	| 'support'
	| 'conversations'
	| 'deadlines'
	| 'staff'
	| 'tasks';

export type ActionAudience = 'everyone' | 'staff' | 'admin';

export const actionAudiences = { everyone: 'everyone', staff: 'staff', admin: 'admin' } as const;

export type McpAction = {
	name: string;
	area: ActionArea;
	audience: ActionAudience;
	isWrite: boolean;
	summary: string;
	guidance?: string;
	readGuidance?: (caller: McpCaller) => Promise<string>;
	inputSchema: Record<string, unknown>;
	module?: OrganisationModule;
	run: (caller: McpCaller, input: Record<string, unknown>) => Promise<McpToolAnswer>;
};

export function readText(input: Record<string, unknown>, field: string): string {
	return String(input[field] ?? '').trim();
}

export function readOptionalText(input: Record<string, unknown>, field: string): string | null {
	const value = readText(input, field);
	if (value === '') return null;
	return value;
}

/** A yes or no that may be left out, read as no; null when what was sent is neither true nor false. */
export function readOptionalFlag(input: Record<string, unknown>, field: string): boolean | null {
	const answer = input[field];
	if (answer === undefined) return false;
	if (typeof answer === 'boolean') return answer;
	return null;
}

/** A list of words that may be left out, read as empty; null when what was sent is not a list of words. */
export function readTextList(input: Record<string, unknown>, field: string): string[] | null {
	const answer = input[field];
	if (answer === undefined) return [];
	const isListOfWords = Array.isArray(answer) && answer.every((item) => typeof item === 'string');
	if (!isListOfWords) return null;
	return answer.map((item: string) => item.trim());
}

export function objectSchema(
	properties: Record<string, unknown>,
	required: string[] = []
): Record<string, unknown> {
	return { type: 'object', properties, required, additionalProperties: false };
}

export const textField = (description: string) => ({ type: 'string', description });

const shownAsMarkdown =
	' — shown as Markdown: put each point of a list on its own line, as "1." or "-", never ' +
	'as an inline (1) (2) (3) run';

/** A text field whose words are read on the site as Markdown. */
export const proseField = (description: string) => textField(`${description}${shownAsMarkdown}`);

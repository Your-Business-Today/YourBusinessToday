import { booksRefusalOpenings } from '$lib/server/mcp/actions/booksAnswer';
import { moduleNotSwitchedOn } from '$lib/server/mcp/organisationModuleGate';
import type { McpToolAnswer } from '$lib/server/mcp/mcpContent';

/** What a press on the site shows: the connector's own sentence, and whether the action refused. */
export type PressAnswer = { isRefused: boolean; message: string };

const lineBreak = '\n';

const refusalOpenings = [...Object.values(booksRefusalOpenings), moduleNotSwitchedOn('books'), 'There is no action called'];

const wholeIdRefusalMark = 'needs whole ids.';

const invoiceAddressPattern = /\/books\/invoices\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;

/**
 * The connector's answer as a press shows it. A refusal is shown whole, since it names the field and the limit; a done
 * press shows its first sentence, because the rest is the record read back, which the page already shows.
 */
export function pressAnswerOf(answer: McpToolAnswer): PressAnswer {
	const text = typeof answer === 'string' ? answer : JSON.stringify(answer);
	if (isRefusal(text)) return { isRefused: true, message: text };
	const [firstLine] = text.split(lineBreak);
	return { isRefused: false, message: firstLine };
}

/** The invoice a done press drafted, read from the address its answer opens it at, or null when it names none. */
export function invoiceIdInAnswer(answer: McpToolAnswer): string | null {
	if (typeof answer !== 'string') return null;
	const found = invoiceAddressPattern.exec(answer);
	if (found === null) return null;
	return found[1];
}

function isRefusal(text: string): boolean {
	const opensWithRefusal = refusalOpenings.some((opening) => text.startsWith(opening));
	return opensWithRefusal || text.includes(wholeIdRefusalMark);
}

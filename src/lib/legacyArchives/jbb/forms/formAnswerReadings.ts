const declarationKind = 'Declaration';
const ticked = 'Yes';

/** A submission's answers by question key; none when what was kept is not that shape. */
export function answersIn(answersJson: string): Record<string, string> {
	const parsed = parsedOf(answersJson);
	if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return {};
	return Object.fromEntries(Object.entries(parsed).map(([key, value]) => [key, String(value ?? '')]));
}

/** A register answer's rows, each a column key to its cell; none when what was kept is not that shape. */
export function tableRowsIn(answer: string): Record<string, string>[] {
	const parsed = parsedOf(answer);
	if (!Array.isArray(parsed)) return [];
	return parsed.filter(isRow).map(rowOf).filter(isWrittenOn);
}

/** An answer as the office read it: a declaration as ticked or not, anything else as it was typed. */
export function answerTextOf(kind: string, answer: string): string {
	const typed = answer.trim();
	if (kind !== declarationKind) return typed;
	return typed === ticked ? 'Ticked' : 'Not ticked';
}

function parsedOf(json: string): unknown {
	try {
		return JSON.parse(json);
	} catch {
		return null;
	}
}

function isRow(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function rowOf(row: Record<string, unknown>): Record<string, string> {
	return Object.fromEntries(Object.entries(row).map(([key, value]) => [key, String(value ?? '').trim()]));
}

function isWrittenOn(row: Record<string, string>): boolean {
	return Object.values(row).some((cell) => cell !== '');
}

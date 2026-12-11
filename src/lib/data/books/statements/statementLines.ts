import { validateIsoDate } from '$lib/data/books/isoDate';
import { validateMoney } from '$lib/data/books/moneyColumn';
import { lineRefusal, statementLimits, statementLineKinds, statementRefusals, type StatementLineKind } from './statementRules';

/** One line of a statement as filed, before it is matched. */
export type StatementLineInput = { lineOn: string; kind: StatementLineKind; reference: string; amount: number };

const noAmount = 0;

const isLineKind = (kind: unknown): kind is StatementLineKind => statementLineKinds.includes(kind as StatementLineKind);

function lineOf(given: Record<string, unknown>): StatementLineInput | string {
	const dateRefusal = validateIsoDate('lineOn', given.lineOn);
	if (dateRefusal !== null) return dateRefusal;
	if (!isLineKind(given.kind)) return statementRefusals.kindUnknown;
	const reference = String(given.reference ?? '').trim();
	if (reference.length > statementLimits.longestReference) return statementRefusals.referenceTooLong;
	const amount = validateMoney('amount', given.amount);
	if (typeof amount === 'string') return amount;
	if (amount === noAmount) return `amount is above zero; ${given.amount} was given.`;
	return { lineOn: given.lineOn as string, kind: given.kind, reference, amount };
}

function refusalOfList(given: unknown): string | null {
	if (!Array.isArray(given) || given.length === 0) return statementRefusals.noLines;
	if (given.length > statementLimits.mostLines) return statementRefusals.tooManyLines;
	return null;
}

/** Every line as given, each checked against its column, or the first refusal naming the line and the field. */
export function readStatementLines(given: unknown): StatementLineInput[] | string {
	const listRefusal = refusalOfList(given);
	if (listRefusal !== null) return listRefusal;
	const lines = (given as Record<string, unknown>[]).map((line) => lineOf(line ?? {}));
	const refused = lines.findIndex((line) => typeof line === 'string');
	if (refused >= 0) return lineRefusal(refused, lines[refused] as string);
	return lines as StatementLineInput[];
}

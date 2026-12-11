/** What a statement line is (migration 0345 holds the same list). */
export const statementLineKinds = ['invoice', 'credit', 'payment'] as const;
export type StatementLineKind = (typeof statementLineKinds)[number];

export const invoiceLine: StatementLineKind = 'invoice';
export const creditLine: StatementLineKind = 'credit';

export const statementLineKindLabels: Record<StatementLineKind, string> = { invoice: 'Invoice', credit: 'Credit', payment: 'Payment' };

/** The limits a statement is filed within (migration 0345 holds the same longest reference). */
export const statementLimits = { longestReference: 200, mostLines: 500 } as const;

/** Why a statement or a match was refused, each naming what it takes. */
export const statementRefusals = {
	noLines: 'lines is needed: give each line of the statement, with its day, kind, reference and amount.',
	tooManyLines: `lines is at most ${statementLimits.mostLines} lines; file a longer statement in parts.`,
	referenceTooLong: `reference is at most ${statementLimits.longestReference} characters.`,
	kindUnknown: `kind is one of ${statementLineKinds.join(', ')}.`,
	billNotTheSuppliers: "That bill is not from this statement's supplier; read_supplier lists its bills."
} as const;

/** A refusal about one line, naming which line it is. */
export function lineRefusal(position: number, refusal: string): string {
	return `Line ${position + 1}: ${refusal}`;
}

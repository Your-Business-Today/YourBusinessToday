import type { StatementLineInput } from './statementLines';

/** One line of a filed statement, with the bill it is matched to, if any. */
export type StatementLine = StatementLineInput & { id: string; expenseId: string | null };

/** A supplier's statement as filed: whose, as at which day, who filed it and when, and its lines in order. */
export type SupplierStatement = {
	id: string;
	supplierId: string;
	statementOn: string;
	filedByName: string;
	filedAt: string;
	lines: StatementLine[];
};

/** A statement as its list shows it, without its lines. */
export type StatementSummary = Omit<SupplierStatement, 'lines'> & { lineCount: number };

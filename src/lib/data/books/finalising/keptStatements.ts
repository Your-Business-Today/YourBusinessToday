import type { BooksStatement } from '../page/booksStatements';
import { ReportKeys } from '../reportsSection/reportKeys';

/** The three statements a finalised period keeps, as the Reports section showed them on the day. */
export type KeptStatements = { trialBalance: BooksStatement; profitAndLoss: BooksStatement; balanceSheet: BooksStatement };

/** A statement as a dated document: its figures as they stood, with no links into books that move on. */
function asDocument(statement: BooksStatement): BooksStatement {
	const rows = statement.rows.map((row) => ({ ...row, href: null, figures: row.figures.map(({ amount }) => ({ amount, href: null })) }));
	return { ...statement, rows };
}

function statementCalled(statements: BooksStatement[], key: string): BooksStatement {
	const found = statements.find((statement) => statement.key === key);
	if (found === undefined) throw new Error(`The books gave no ${key} to keep.`);
	return asDocument(found);
}

export function keptStatementsOf(statements: BooksStatement[]): KeptStatements {
	return {
		trialBalance: statementCalled(statements, ReportKeys.trialBalance),
		profitAndLoss: statementCalled(statements, ReportKeys.profitAndLoss),
		balanceSheet: statementCalled(statements, ReportKeys.balanceSheet)
	};
}

/** The kept statements in the order a finalised period shows them. */
export function keptStatementList(kept: KeptStatements): BooksStatement[] {
	return [kept.profitAndLoss, kept.balanceSheet, kept.trialBalance];
}

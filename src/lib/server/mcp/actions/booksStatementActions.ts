import { describeReconciliation, describeStatements } from '$lib/data/books/statements/describeStatement';
import { fileStatement, supplierWithBillsOf } from '$lib/server/books/statements/fileStatement';
import { matchStatementLine } from '$lib/server/books/statements/matchStatementLine';
import { statementFields } from '$lib/server/books/statements/statementFields';
import { findStatements } from '$lib/server/books/statements/statementRecords';
import { readStatementReconciled } from '$lib/server/books/statements/statementReconciliation';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, readOptionalText, type McpAction } from '../actionTypes';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';

const { supplierId, statementOn, lines, statementId, lineId, expenseId } = statementFields;
const organisationId = booksOrganisationField;

const fileAsPrinted =
	'File the statement as printed, line by line, read from the statement the person gives you or typed by them. ' +
	'Then read_supplier_statement and give the person what is missing on either side, the credits to allocate and the ageing.';

export const booksStatementActions: McpAction[] = [
	moduleAction('books', {
		name: 'file_supplier_statement',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "file a supplier's statement line by line; each invoice line is matched to the supplier's bill by its reference or amount",
		guidance: fileAsPrinted,
		inputSchema: objectSchema({ organisationId, supplierId, statementOn, lines }, ['organisationId', 'supplierId', 'statementOn', 'lines']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.saving, async () => {
				const filed = { organisationId: organisation.id, supplierId: input.supplierId, statementOn: input.statementOn, lines: input.lines, accountId: caller.accountId };
				const { statementId: filedId, matchedCount } = await fileStatement(caller.supabase, filed);
				return `Filed the statement and matched ${matchedCount} invoice line(s) to bills. read_supplier_statement with statementId ${filedId} sets it against the books.`;
			})
	}),
	moduleAction('books', {
		name: 'list_supplier_statements',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "list the statements filed from one of an organisation's suppliers, the latest first",
		guidance: 'Give the person each statement as the answer names it.',
		inputSchema: objectSchema({ organisationId, supplierId }, ['organisationId', 'supplierId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const supplier = await supplierWithBillsOf(caller.supabase, organisation.id, input.supplierId);
				return describeStatements(supplier.name, await findStatements(caller.supabase, organisation.id, supplier.id));
			})
	}),
	moduleAction('books', {
		name: 'read_supplier_statement',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: "set a supplier's statement against the books: what is missing on either side, credits not yet allocated and how old the debt is",
		guidance: 'Give the person each difference as the answer names it.',
		inputSchema: objectSchema({ organisationId, statementId }, ['organisationId', 'statementId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const { statement, supplier, reconciliation } = await readStatementReconciled(caller.supabase, organisation.id, input.statementId);
				return describeReconciliation(supplier.name, statement, reconciliation);
			})
	}),
	moduleAction('books', {
		name: 'match_statement_line',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "match a line of a supplier's statement to one of the supplier's bills, allocating a credit to it, or take a match off",
		guidance: 'Match only as the person says, after reading the line and the bill back to them.',
		inputSchema: objectSchema({ organisationId, statementId, lineId, expenseId }, ['organisationId', 'statementId', 'lineId']),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.changing, async () => {
				const asked = { organisationId: organisation.id, statementId: input.statementId, lineId: input.lineId, expenseId: readOptionalText(input, 'expenseId') };
				await matchStatementLine(caller.supabase, asked);
				return asked.expenseId === null ? 'Took the match off the line.' : 'Matched the line to the bill.';
			})
	})
];

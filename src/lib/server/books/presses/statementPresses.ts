import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

type Params = Partial<Record<string, string>>;

const lineNames = ['lineOn', 'kind', 'reference', 'amount'] as const;

/** Each row of the statement form as one line, the rows left wholly blank left out. */
function linesOf(form: FormData): Record<string, string>[] {
	const columns = lineNames.map((name) => form.getAll(name).map(String));
	const [days] = columns;
	const rows = days.map((_, row) => Object.fromEntries(lineNames.map((name, column) => [name, columns[column][row] ?? ''])));
	return rows.filter((row) => row.lineOn !== '' || row.reference !== '' || row.amount !== '');
}

const statementOf = (params: Params) => ({ statementId: params.statementId ?? '' });

/** Each press on a supplier's page and its statements' pages, with the connector action it runs. */
export const statementPresses = {
	fileStatement: {
		actionName: 'file_supplier_statement',
		fieldsOf: (form, params) => ({ supplierId: params.supplierId ?? '', ...typedFieldsOf(form, ['statementOn']), lines: linesOf(form) })
	},
	matchLine: {
		actionName: 'match_statement_line',
		fieldsOf: (form, params) => ({ ...statementOf(params), ...typedFieldsOf(form, ['lineId', 'expenseId']) })
	}
} satisfies Record<string, BooksPressDefinition>;

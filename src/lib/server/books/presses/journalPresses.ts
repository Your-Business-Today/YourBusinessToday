import { postedLinesField, readPostedLines } from '$lib/data/books/presses/postedLines';
import type { BooksPressDefinition } from './booksPress';
import { countedFieldsOf, typedFieldsOf } from './pressFields';

const monthEndCostNames = ['description', 'expenseAccountId', 'costCentreId'];

/** Each press that posts to the ledger from the Reports page, with the connector action it runs and how its form becomes its input. */
export const journalPresses = {
	postJournal: {
		actionName: 'post_journal',
		fieldsOf: (form) => ({ ...typedFieldsOf(form, ['journalDate', 'description']), lines: readPostedLines(form.get(postedLinesField)) })
	},
	accrueCost: { actionName: 'create_accrual', fieldsOf: (form) => typedFieldsOf(form, ['monthKey', 'amount', ...monthEndCostNames]) },
	releasePrepayment: {
		actionName: 'create_prepayment_release',
		fieldsOf: (form) => ({ ...typedFieldsOf(form, ['firstMonthKey', 'totalAmount', ...monthEndCostNames]), ...countedFieldsOf(form, ['monthCount']) })
	}
} satisfies Record<string, BooksPressDefinition>;

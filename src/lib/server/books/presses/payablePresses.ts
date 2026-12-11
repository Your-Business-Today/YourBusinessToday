import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

const billOf = (form: FormData) => ({ expenseId: String(form.get('expenseId') ?? '') });

/** Each press on the Payables page, with the connector action it runs. */
export const payablePresses = {
	approveBill: { actionName: 'approve_bill', fieldsOf: billOf },
	holdBill: { actionName: 'hold_bill', fieldsOf: (form) => ({ ...billOf(form), ...typedFieldsOf(form, ['reason']) }) }
} satisfies Record<string, BooksPressDefinition>;

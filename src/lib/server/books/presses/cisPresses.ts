import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

/** Each CIS press on the books pages, with the connector action it runs and how its form becomes that action's input. */
export const cisPresses = {
	takeCisOnBill: { actionName: 'take_cis_on_bill', fieldsOf: (form, params) => ({ expenseId: params.expenseId ?? '', ...typedFieldsOf(form, ['labour']) }) }
} satisfies Record<string, BooksPressDefinition>;

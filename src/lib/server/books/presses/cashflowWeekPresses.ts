import { moneyOutFormFields } from '$lib/data/books/presses/moneyOutForms';
import type { BooksPressDefinition } from './booksPress';
import { tickedFieldsOf, typedFieldsOf } from './pressFields';

const { cashflowItemId } = moneyOutFormFields;

/** The press that places a forecast item in the weekly grid, with the connector action it runs. */
export const cashflowWeekPresses = {
	placeCashflowItem: { actionName: 'place_cashflow_item', fieldsOf: (form) => ({ ...typedFieldsOf(form, [cashflowItemId, 'group', 'dayOfMonth']), ...tickedFieldsOf(form, ['isProposed']) }) }
} satisfies Record<string, BooksPressDefinition>;

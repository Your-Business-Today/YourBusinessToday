import { moneyOutFormFields } from '$lib/data/books/presses/moneyOutForms';
import type { BooksPressDefinition } from './booksPress';
import { emptiedAsNoneOf, tickedFieldsOf, typedFieldsOf } from './pressFields';
import { billFieldNames } from './supplierPresses';

const { bankLineId, cashflowItemId, expenseId } = moneyOutFormFields;

const costNames = ['expenseDate', 'supplier', 'description', 'amount', 'vatRate', 'vatAmount', 'expenseAccountId', 'costCentreId', ...billFieldNames];
const matchedCostNames = ['supplier', 'description', 'vatRate', 'vatAmount', 'expenseAccountId', 'costCentreId'];
const cashflowNames = ['title', 'direction', 'amount', 'repeats', 'firstMonth'];
const upFront = ['isPaidUpFront'];

const idOf = (form: FormData, name: string) => ({ [name]: String(form.get(name) ?? '') });

/** Each setting of a forecast item as the form holds it; notes and the last month always go, so emptying one clears it. */
function cashflowSettingsOf(form: FormData): Record<string, unknown> {
	const notes = String(form.get('notes') ?? '');
	return { ...typedFieldsOf(form, cashflowNames), lastMonth: emptiedAsNoneOf(form, 'lastMonth'), notes };
}

/** Each press on the Accounts pages for money out and cash, with the connector action it runs and how its form becomes its input. */
export const moneyOutPresses = {
	recordCost: {
		actionName: 'record_expense',
		fieldsOf: (form) => ({ ...typedFieldsOf(form, costNames), ...tickedFieldsOf(form, [...upFront, 'isPaid']) })
	},
	deleteCost: { actionName: 'delete_expense', fieldsOf: (_, params) => ({ expenseId: params.expenseId ?? '' }) },
	payCost: { actionName: 'pay_expense', fieldsOf: (form) => ({ ...idOf(form, expenseId), ...typedFieldsOf(form, ['paidOn']) }) },
	matchToInvoice: {
		actionName: 'match_bank_line',
		fieldsOf: (form) => ({ ...idOf(form, bankLineId), invoicePayment: typedFieldsOf(form, ['invoiceId']) })
	},
	matchToCost: {
		actionName: 'match_bank_line',
		fieldsOf: (form) => ({ ...idOf(form, bankLineId), cost: { ...typedFieldsOf(form, matchedCostNames), ...tickedFieldsOf(form, upFront) } })
	},
	addCashflowItem: { actionName: 'add_cashflow_item', fieldsOf: cashflowSettingsOf },
	changeCashflowItem: { actionName: 'update_cashflow_item', fieldsOf: (form) => ({ ...idOf(form, cashflowItemId), ...cashflowSettingsOf(form) }) },
	keepItemInCostCentre: {
		actionName: 'set_cashflow_item_cost_centre',
		fieldsOf: (form) => ({ ...idOf(form, cashflowItemId), ...typedFieldsOf(form, ['costCentreId']) })
	}
} satisfies Record<string, BooksPressDefinition>;

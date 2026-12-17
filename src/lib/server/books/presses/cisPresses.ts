import { cisDeclarations } from '$lib/data/books/cis/govTalk/cis300Body';
import type { BooksPressDefinition } from './booksPress';
import { tickedFieldsOf, typedFieldsOf } from './pressFields';

const declarationNames = cisDeclarations.map((declaration) => declaration.name);

/** Each CIS press on the books pages, with the connector action it runs and how its form becomes that action's input. */
export const cisPresses = {
	takeCisOnBill: { actionName: 'take_cis_on_bill', fieldsOf: (form, params) => ({ expenseId: params.expenseId ?? '', ...typedFieldsOf(form, ['labour']) }) },
	keepCisContractor: {
		actionName: 'keep_cis_contractor',
		fieldsOf: (form) => typedFieldsOf(form, ['employerReference', 'accountsOfficeReference', 'uniqueTaxpayerReference'])
	},
	markCisReturnFiled: { actionName: 'mark_cis_return_filed', fieldsOf: (_form, params) => ({ taxMonth: params.taxMonth ?? '' }) },
	sendCisReturnToHmrc: {
		actionName: 'send_cis_return_to_hmrc',
		fieldsOf: (form, params) => ({ taxMonth: params.taxMonth ?? '', ...tickedFieldsOf(form, declarationNames) })
	},
	checkCisReturnWithHmrc: { actionName: 'check_cis_return_with_hmrc', fieldsOf: (_form, params) => ({ taxMonth: params.taxMonth ?? '' }) }
} satisfies Record<string, BooksPressDefinition>;

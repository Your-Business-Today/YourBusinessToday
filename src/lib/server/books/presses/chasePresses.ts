import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

const chaseNames = ['chasedOn', 'method', 'note', 'promisedAmount', 'promisedOn', 'nextChaseOn'] as const;

const invoiceIdsOf = (form: FormData) => form.getAll('invoiceId').map(String);

/** Each press on a customer's chasing page, with the connector action it runs. */
export const chasePresses = {
	recordChase: {
		actionName: 'record_invoice_chase',
		fieldsOf: (form, params) => ({ customerId: params.customerId ?? '', ...typedFieldsOf(form, chaseNames), invoiceIds: invoiceIdsOf(form) })
	},
	holdInvoice: { actionName: 'hold_invoice_off_chase', fieldsOf: (form) => typedFieldsOf(form, ['invoiceId', 'reason']) },
	releaseHold: { actionName: 'release_invoice_chase_hold', fieldsOf: (form) => typedFieldsOf(form, ['invoiceId']) }
} satisfies Record<string, BooksPressDefinition>;

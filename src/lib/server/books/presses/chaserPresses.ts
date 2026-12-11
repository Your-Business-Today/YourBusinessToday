import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

const chaserNames = ['sendTo', 'subject', 'body', 'nextChaseOn'] as const;

const invoiceIdsOf = (form: FormData) => form.getAll('invoiceId').map(String);

/** Each press on the chasers a customer's page and the Chases page show, with the connector action it runs. */
export const chaserPresses = {
	draftChaser: {
		actionName: 'draft_chaser',
		fieldsOf: (form, params) => ({ customerId: params.customerId ?? '', ...typedFieldsOf(form, chaserNames), invoiceIds: invoiceIdsOf(form) })
	},
	sendChaser: { actionName: 'send_chaser', fieldsOf: (form) => typedFieldsOf(form, ['draftId']) },
	withdrawChaser: { actionName: 'withdraw_chaser_draft', fieldsOf: (form) => typedFieldsOf(form, ['draftId']) }
} satisfies Record<string, BooksPressDefinition>;

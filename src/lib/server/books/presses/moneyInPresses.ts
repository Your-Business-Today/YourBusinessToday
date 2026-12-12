import type { BooksPressDefinition } from './booksPress';
import { billingFormFields, readPostedSchedule } from '$lib/data/books/billingScheduleFormField';
import { postedLinesField, readPostedLines } from '$lib/data/books/presses/postedLines';
import { typedFieldsOf, writtenFieldsOf } from './pressFields';

const customerFieldNames = ['name', 'contactName', 'email', 'address'];
const invoiceHeadingNames = ['customerId', 'issueDate', 'dueDate', 'reference', 'notes'];

const invoiceOf = (params: Partial<Record<string, string>>) => ({ invoiceId: params.invoiceId ?? '' });
const customerOf = (form: FormData) => ({ customerId: String(form.get('customerId') ?? '') });
const scheduleOf = (form: FormData) => ({ scheduleId: String(form.get(billingFormFields.scheduleId) ?? '') });

/** Each press on the Accounts pages for money in, with the connector action it runs and how its form becomes that action's input. */
export const moneyInPresses = {
	addCustomer: { actionName: 'create_customer', fieldsOf: (form) => typedFieldsOf(form, customerFieldNames) },
	changeCustomer: { actionName: 'update_customer', fieldsOf: (form) => ({ ...customerOf(form), ...writtenFieldsOf(form, customerFieldNames) }) },
	archiveCustomer: { actionName: 'update_customer', fieldsOf: (form) => ({ ...customerOf(form), isArchived: true }) },
	restoreCustomer: { actionName: 'update_customer', fieldsOf: (form) => ({ ...customerOf(form), isArchived: false }) },
	draftInvoice: {
		actionName: 'create_invoice',
		fieldsOf: (form) => ({ ...typedFieldsOf(form, invoiceHeadingNames), lines: readPostedLines(form.get(postedLinesField)) })
	},
	issueInvoice: { actionName: 'issue_invoice', fieldsOf: (_, params) => invoiceOf(params) },
	sendInvoice: { actionName: 'send_invoice', fieldsOf: (form, params) => ({ ...invoiceOf(params), ...typedFieldsOf(form, ['to']) }) },
	voidInvoice: { actionName: 'void_invoice', fieldsOf: (_, params) => invoiceOf(params) },
	changeDraftInvoice: { actionName: 'update_draft_invoice', fieldsOf: (form, params) => ({ ...invoiceOf(params), ...draftChangeOf(form) }) },
	deleteInvoice: { actionName: 'delete_invoice', fieldsOf: (_, params) => invoiceOf(params) },
	recordPayment: {
		actionName: 'record_invoice_payment',
		fieldsOf: (form, params) => ({ ...invoiceOf(params), ...typedFieldsOf(form, ['paidOn', 'amount']) })
	},
	setSchedule: { actionName: 'create_billing_schedule', fieldsOf: scheduleFieldsOf },
	runBillingSchedules: { actionName: 'run_billing_schedules', fieldsOf: () => ({}) },
	pauseSchedule: { actionName: 'update_billing_schedule', fieldsOf: (form) => ({ ...scheduleOf(form), isPaused: true }) },
	resumeSchedule: { actionName: 'update_billing_schedule', fieldsOf: (form) => ({ ...scheduleOf(form), isPaused: false }) },
	endSchedule: { actionName: 'update_billing_schedule', fieldsOf: (form) => ({ ...scheduleOf(form), ...typedFieldsOf(form, ['endsOn']) }) }
} satisfies Record<string, BooksPressDefinition>;

/** The draft as the change form holds it: the dates left out when emptied so they stay, the reference and notes always sent so emptying one clears it. */
function draftChangeOf(form: FormData): Record<string, unknown> {
	const written = writtenFieldsOf(form, ['reference', 'notes']);
	return { ...typedFieldsOf(form, ['customerId', 'issueDate', 'dueDate']), ...written, lines: readPostedLines(form.get(postedLinesField)) };
}

function scheduleFieldsOf(form: FormData): Record<string, unknown> | string {
	const schedule = readPostedSchedule(form.get(billingFormFields.schedule));
	if (typeof schedule === 'string') return schedule;
	return { ...schedule, ...typedFieldsOf(form, ['customerId']) };
}

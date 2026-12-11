import type { RequestEvent } from '@sveltejs/kit';
import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import type { BooksPress } from './pressConnectorAction';
import { billingFormFields, readPostedSchedule } from '$lib/data/books/billingScheduleFormField';
import { postedLinesField, readPostedLines } from '$lib/data/books/presses/postedLines';
import { typedFieldsOf } from './pressFields';

type PressEvent = Pick<RequestEvent, 'locals' | 'params' | 'request'>;

type FieldsReader = (form: FormData, params: Partial<Record<string, string>>) => Record<string, unknown> | string;

const customerFieldNames = ['name', 'contactName', 'email', 'address'];
const invoiceHeadingNames = ['customerId', 'issueDate', 'dueDate', 'reference', 'notes'];

const invoiceOf = (params: Partial<Record<string, string>>) => ({ invoiceId: params.invoiceId ?? '' });
const scheduleOf = (form: FormData) => ({ scheduleId: String(form.get(billingFormFields.scheduleId) ?? '') });

/** Each press on the Accounts pages for money in, with the connector action it runs and how its form becomes that action's input. */
export const moneyInPresses = {
	addCustomer: { actionName: 'create_customer', fieldsOf: (form) => typedFieldsOf(form, customerFieldNames) },
	draftInvoice: {
		actionName: 'create_invoice',
		fieldsOf: (form) => ({ ...typedFieldsOf(form, invoiceHeadingNames), lines: readPostedLines(form.get(postedLinesField)) })
	},
	issueInvoice: { actionName: 'issue_invoice', fieldsOf: (_, params) => invoiceOf(params) },
	sendInvoice: { actionName: 'send_invoice', fieldsOf: (form, params) => ({ ...invoiceOf(params), ...typedFieldsOf(form, ['to']) }) },
	voidInvoice: { actionName: 'void_invoice', fieldsOf: (_, params) => invoiceOf(params) },
	recordPayment: {
		actionName: 'record_invoice_payment',
		fieldsOf: (form, params) => ({ ...invoiceOf(params), ...typedFieldsOf(form, ['paidOn', 'amount']) })
	},
	setSchedule: { actionName: 'create_billing_schedule', fieldsOf: scheduleFieldsOf },
	pauseSchedule: { actionName: 'update_billing_schedule', fieldsOf: (form) => ({ ...scheduleOf(form), isPaused: true }) },
	resumeSchedule: { actionName: 'update_billing_schedule', fieldsOf: (form) => ({ ...scheduleOf(form), isPaused: false }) },
	endSchedule: { actionName: 'update_billing_schedule', fieldsOf: (form) => ({ ...scheduleOf(form), ...typedFieldsOf(form, ['endsOn']) }) }
} satisfies Record<string, { actionName: string; fieldsOf: FieldsReader }>;

export type MoneyInPress = keyof typeof moneyInPresses;

/**
 * The press the signed-in person made, once the Accounts gate has let them in, ready to run as the connector runs it, or
 * why the form could not be read.
 */
export async function readMoneyInPress({ locals, params, request }: PressEvent, press: MoneyInPress): Promise<BooksPress | string> {
	const organisationId = params.organisationId ?? '';
	const { user } = await requireOrganisationModule(locals, organisationId, 'books');
	const form = await request.formData();
	const { actionName, fieldsOf } = moneyInPresses[press];
	const fields = fieldsOf(form, params);
	if (typeof fields === 'string') return fields;
	return { accountId: user.id, organisationId, actionName, fields };
}

function scheduleFieldsOf(form: FormData): Record<string, unknown> | string {
	const schedule = readPostedSchedule(form.get(billingFormFields.schedule));
	if (typeof schedule === 'string') return schedule;
	return { ...schedule, ...typedFieldsOf(form, ['customerId']) };
}

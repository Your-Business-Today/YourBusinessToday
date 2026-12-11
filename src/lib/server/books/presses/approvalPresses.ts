import type { BooksPressDefinition } from './booksPress';
import { typedFieldsOf } from './pressFields';

type Params = Partial<Record<string, string>>;

const invoiceOf = (form: FormData, params: Params) => ({ invoiceId: params.invoiceId ?? String(form.get('invoiceId') ?? '') });
const scheduleOf = (form: FormData) => ({ scheduleId: String(form.get('scheduleId') ?? '') });
const reasonOf = (form: FormData) => typedFieldsOf(form, ['reason']);

/** Each approval press, on an invoice's page or the Approvals page, with the connector action it runs. */
export const approvalPresses = {
	approveInvoice: { actionName: 'approve_invoice', fieldsOf: invoiceOf },
	sendInvoiceBack: { actionName: 'send_invoice_back', fieldsOf: (form, params) => ({ ...invoiceOf(form, params), ...reasonOf(form) }) },
	approveSchedule: { actionName: 'approve_billing_schedule', fieldsOf: scheduleOf },
	sendScheduleBack: { actionName: 'send_billing_schedule_back', fieldsOf: (form) => ({ ...scheduleOf(form), ...reasonOf(form) }) }
} satisfies Record<string, BooksPressDefinition>;

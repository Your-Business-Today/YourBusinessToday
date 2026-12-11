import type { BooksPressDefinition } from './booksPress';

const payeesOf = (form: FormData) => form.getAll('payee').map(String);

/** Each press on the Pay runs page, with the connector action it runs. */
export const payRunPresses = {
	drawUpPayRun: { actionName: 'draw_up_pay_run', fieldsOf: (form) => ({ payOn: String(form.get('payOn') ?? ''), payees: payeesOf(form) }) },
	withdrawPayRun: { actionName: 'withdraw_pay_run', fieldsOf: (form) => ({ payRunId: String(form.get('payRunId') ?? '') }) },
	approvePayRun: { actionName: 'approve_pay_run', fieldsOf: (_form, params) => ({ payRunId: params.payRunId ?? '' }) }
} satisfies Record<string, BooksPressDefinition>;

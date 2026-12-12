import { payRefusals } from '$lib/data/staff/pay/payRefusals';
import { openPayRegister } from '$lib/server/staff/pay/payReach';
import { readPayPeriods } from '$lib/server/staff/pay/readPayPeriods';
import { payPeriodGiven } from '$lib/server/staff/pay/payPeriodGiven';
import { openPayPeriod } from '$lib/server/staff/pay/openPayPeriod';
import { filePayFigures } from '$lib/server/staff/pay/filePayFigures';
import { approvePayFigures } from '$lib/server/staff/pay/approvePayFigures';
import { grantPayReport } from '$lib/server/staff/pay/grantPayReport';
import { recordPayReport } from '$lib/server/staff/pay/recordPayReport';
import { payReportLink } from '$lib/server/staff/pay/payReportLink';
import { describePayPeriod, describePayPeriods } from './describePayPeriods';
import { readPayPostings } from '$lib/server/staff/payBooks/postedPay';
import { keeperOf } from './staffRuns';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';
import type { LeaveKeeping } from '$lib/server/staff/leave/leaveKeeping';

type Input = Record<string, unknown>;

const answerOf = (keeping: LeaveKeeping) => (keeping.isKept ? keeping.message : keeping.refusal);

export async function showPayPeriods(caller: McpCaller, _input: Input, organisation: Organisation) {
	const view = await openPayRegister(caller.supabase, keeperOf(caller, organisation));
	if (view === null) return payRefusals.notADirector;
	return describePayPeriods(await readPayPeriods(caller.supabase, organisation.id));
}

export async function showPayPeriod(caller: McpCaller, input: Input, organisation: Organisation) {
	const view = await openPayRegister(caller.supabase, keeperOf(caller, organisation));
	if (view === null) return payRefusals.notADirector;
	const period = await payPeriodGiven(caller.supabase, organisation.id, input);
	if (typeof period === 'string') return period;
	const postings = await readPayPostings(caller.supabase, period.id);
	return describePayPeriod(period, view.register, postings);
}

export async function startPayPeriod(caller: McpCaller, input: Input, organisation: Organisation) {
	const opening = await openPayPeriod(caller.supabase, keeperOf(caller, organisation), input);
	if ('refusal' in opening) return opening.refusal;
	return `The pay period is open (payPeriodId: ${opening.payPeriodId}). File its figures with file_pay_figures.`;
}

export async function keepPayFigures(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await filePayFigures(caller.supabase, keeperOf(caller, organisation), input));
}

export async function approveFigures(caller: McpCaller, input: Input, organisation: Organisation) {
	return answerOf(await approvePayFigures(caller.supabase, keeperOf(caller, organisation), input));
}

export async function grantReportUpload(caller: McpCaller, input: Input, organisation: Organisation) {
	const grant = await grantPayReport(caller.supabase, keeperOf(caller, organisation), input);
	if ('refusal' in grant) return grant.refusal;
	return `Send the file to ${grant.uploadUrl}, then call record_pay_report with reportId ${grant.reportId}.`;
}

export async function keepArrivedReport(caller: McpCaller, input: Input, organisation: Organisation) {
	const refusal = await recordPayReport(caller.supabase, keeperOf(caller, organisation), input);
	return refusal ?? 'The payroll report is kept on the pay period.';
}

export async function fetchPayReport(caller: McpCaller, input: Input, organisation: Organisation) {
	const fetched = await payReportLink(caller.supabase, keeperOf(caller, organisation), input);
	if ('refusal' in fetched) return fetched.refusal;
	return `The payroll report, for the next few minutes: ${fetched.link}`;
}

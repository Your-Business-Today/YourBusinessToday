import { readPersonPayslips, findPayslip } from '$lib/server/staff/payslips/readPersonPayslips';
import { grantPayslipFile } from '$lib/server/staff/payslips/grantPayslipFile';
import { recordPayslipFile } from '$lib/server/staff/payslips/recordPayslipFile';
import { payslipFileLink } from '$lib/server/staff/payslips/payslipFileLink';
import { describePayslip, describePersonPayslips } from './describePayslips';
import { keeperOf } from './staffRuns';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

type Input = Record<string, unknown>;

export async function showPayslips(caller: McpCaller, input: Input, organisation: Organisation) {
	const person = await readPersonPayslips(caller.supabase, keeperOf(caller, organisation), input.staffMemberId);
	if (typeof person === 'string') return person;
	return describePersonPayslips(person);
}

export async function showPayslip(caller: McpCaller, input: Input, organisation: Organisation) {
	const found = await findPayslip(caller.supabase, keeperOf(caller, organisation), input);
	if (typeof found === 'string') return found;
	const { member, payslip } = found;
	return describePayslip(member.fullName, payslip);
}

export async function grantPayslipUpload(caller: McpCaller, input: Input, organisation: Organisation) {
	const grant = await grantPayslipFile(caller.supabase, keeperOf(caller, organisation), input);
	if ('refusal' in grant) return grant.refusal;
	return `Send the file to ${grant.uploadUrl}, then call record_payslip with fileId ${grant.fileId}.`;
}

export async function keepArrivedPayslip(caller: McpCaller, input: Input, organisation: Organisation) {
	const refusal = await recordPayslipFile(caller.supabase, keeperOf(caller, organisation), input);
	return refusal ?? 'The payslip file is kept beside the payslip.';
}

export async function fetchPayslipFile(caller: McpCaller, input: Input, organisation: Organisation) {
	const fetched = await payslipFileLink(caller.supabase, keeperOf(caller, organisation), input);
	if ('refusal' in fetched) return fetched.refusal;
	return `The payslip PDF, for the next few minutes: ${fetched.link}`;
}

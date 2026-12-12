import { emailSenders, sendsEmailFrom } from '../sendsEmail';
import { payslipAction } from './payslipActions';
import { periodToTell } from './payslipSchemas';
import { keeperOf } from './staffRuns';
import { tellPayslipsReady } from '$lib/server/staff/payslips/tellPayslipsReady';
import type { McpCaller } from '../resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

async function tellPayslips(caller: McpCaller, input: Record<string, unknown>, organisation: Organisation) {
	const keeping = await tellPayslipsReady(caller.supabase, keeperOf(caller, organisation), input);
	return keeping.isKept ? keeping.message : keeping.refusal;
}

export const payslipTellingAction = payslipAction({
	name: 'tell_payslips_ready',
	isWrite: true,
	summary: sendsEmailFrom(
		emailSenders.yourBusinessToday,
		'email each person on a period’s approved figures, not told yet, that their payslip is ready to read; directors only'
	),
	inputSchema: periodToTell,
	run: tellPayslips
});

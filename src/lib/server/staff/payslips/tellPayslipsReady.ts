import type { SupabaseClient } from '@supabase/supabase-js';
import { payslipRefusals } from '$lib/data/staff/payslips/payslipRefusals';
import { payslipTellingOf } from '$lib/data/staff/payslips/payslipNotices';
import { keptLeave, refusedLeave, type LeaveKeeping } from '../leave/leaveKeeping';
import { openPayRegister } from '../pay/payReach';
import { payPeriodGiven } from '../pay/payPeriodGiven';
import type { StaffKeeper } from '../staffRegisterView';
import { emailPayslipReady } from './payslipEmail';
import { payslipTables } from './payslipStorage';

async function alreadyToldOn(supabase: SupabaseClient, versionId: string): Promise<Set<string>> {
	const { data, error } = await supabase.from(payslipTables.notices).select('staff_member_id').eq('version_id', versionId);
	if (error) throw error;
	return new Set(data.map((row) => String(row.staff_member_id)));
}

function toldInWords(toldCount: number, withoutLogin: string[]): string {
	const told = toldCount === 0 ? 'Nobody was left to tell.' : `${toldCount} told their payslip is ready.`;
	if (withoutLogin.length === 0) return told;
	return `${told} No login, so not told: ${withoutLogin.join(', ')}.`;
}

/** A director emails each person on a period's approved filing, not told of it yet, that their payslip is ready. */
export async function tellPayslipsReady(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<LeaveKeeping> {
	const view = await openPayRegister(supabase, keeper);
	if (view === null) return refusedLeave(payslipRefusals.notADirector);
	const period = await payPeriodGiven(supabase, keeper.organisationId, input);
	if (typeof period === 'string') return refusedLeave(period);
	const filing = period.versions.find((version) => version.approvedAt !== null);
	if (filing === undefined) return refusedLeave(payslipRefusals.notApproved);
	const { toTell, withoutLogin } = payslipTellingOf(filing.lines, view.register, await alreadyToldOn(supabase, filing.id));
	for (const member of toTell) {
		await emailPayslipReady(supabase, member, period);
		const notice = { pay_period_id: period.id, version_id: filing.id, staff_member_id: member.id, sent_by: keeper.accountId };
		const { error } = await supabase.from(payslipTables.notices).upsert(notice, { onConflict: 'version_id,staff_member_id', ignoreDuplicates: true });
		if (error) throw error;
	}
	const namesWithoutLogin = withoutLogin.map((member) => member.fullName);
	return keptLeave(toldInWords(toTell.length, namesWithoutLogin));
}

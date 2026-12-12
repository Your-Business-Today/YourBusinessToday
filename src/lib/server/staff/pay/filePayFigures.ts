import type { SupabaseClient } from '@supabase/supabase-js';
import { validatePayFiling } from '$lib/data/staff/pay/validatePayFiling';
import { filingRefusal } from '$lib/data/staff/pay/payChecks';
import { payRefusals } from '$lib/data/staff/pay/payRefusals';
import { totalOf } from '$lib/data/staff/pay/payFigures';
import type { StaffKeeper } from '../staffRegisterView';
import { keptLeave, refusedLeave, type LeaveKeeping } from '../leave/leaveKeeping';
import { openPayRegister } from './payReach';
import { payPeriodGiven } from './payPeriodGiven';
import { payLineRow } from './payRecords';
import { keepPayFiling } from './keepPayFiling';
import { payTables } from './payStorage';

const firstVersion = 1;

/** A director files every person's figures for a period; a period already filed gets a new version, never an edit. */
export async function filePayFigures(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<LeaveKeeping> {
	const view = await openPayRegister(supabase, keeper);
	if (view === null) return refusedLeave(payRefusals.notADirector);
	const period = await payPeriodGiven(supabase, keeper.organisationId, input);
	if (typeof period === 'string') return refusedLeave(period);
	const given = validatePayFiling(input);
	if (typeof given === 'string') return refusedLeave(given);
	const { lines, note } = given;
	const refusal = filingRefusal(view.register, lines);
	if (refusal !== null) return refusedLeave(refusal);
	const [latest] = period.versions;
	const versionNumber = latest === undefined ? firstVersion : latest.versionNumber + firstVersion;
	const versionId = await keepPayFiling(supabase, { payPeriodId: period.id, versionNumber, note, filedBy: keeper.accountId });
	const { error } = await supabase.from(payTables.lines).insert(lines.map((line) => payLineRow(versionId, line)));
	if (error) throw error;
	const net = totalOf(lines, 'net').toFixed(2);
	return keptLeave(
		`Filed version ${versionNumber}: ${lines.length} people, net pay £${net}. It waits for a director to approve it (versionId: ${versionId}).`
	);
}

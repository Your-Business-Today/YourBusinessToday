import type { SupabaseClient } from '@supabase/supabase-js';
import { isUuid } from '$lib/data/isUuid';
import { payRefusals } from '$lib/data/staff/pay/payRefusals';
import type { StaffKeeper } from '../staffRegisterView';
import { keptLeave, refusedLeave, type LeaveKeeping } from '../leave/leaveKeeping';
import { openPayRegister } from './payReach';
import { payPeriodGiven } from './payPeriodGiven';
import { payTables } from './payStorage';
import { postPayJournal } from '../payBooks/postPayJournal';

const uniqueViolation = '23505';

/** A director approves the latest filing of a period and it posts to the books; an approved filing stays as it is, and a correction is filed anew. */
export async function approvePayFigures(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<LeaveKeeping> {
	const view = await openPayRegister(supabase, keeper);
	if (view === null) return refusedLeave(payRefusals.notADirector);
	const versionId = String(input.versionId ?? '');
	if (!isUuid(versionId)) return refusedLeave(payRefusals.versionId);
	const period = await payPeriodGiven(supabase, keeper.organisationId, input);
	if (typeof period === 'string') return refusedLeave(period);
	const version = period.versions.find((candidate) => candidate.id === versionId);
	if (version === undefined) return refusedLeave(payRefusals.noSuchVersion);
	if (version.approvedAt !== null) return refusedLeave(payRefusals.alreadyApproved);
	const [latest] = period.versions;
	if (latest.id !== version.id) return refusedLeave(payRefusals.notLatest);
	const { error } = await supabase.from(payTables.approvals).insert({ version_id: version.id, approved_by: keeper.accountId });
	if (error?.code === uniqueViolation) return refusedLeave(payRefusals.alreadyApproved);
	if (error) throw error;
	const posting = await postPayJournal(supabase, keeper, { payPeriodId: period.id });
	const books = posting.isKept ? posting.message : `It is not in the books yet: ${posting.refusal}`;
	return keptLeave(`Version ${version.versionNumber} of the pay figures is approved. ${books}`);
}

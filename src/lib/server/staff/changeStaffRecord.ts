import type { SupabaseClient } from '@supabase/supabase-js';
import { validateStaffDetails } from '$lib/data/staff/validateStaffDetails';
import { staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { lineManagerRefusal, loginRefusal, readGivenLogin } from './staffRecordChecks';
import { findReadableStaffMember, openStaffRegister, type StaffKeeper } from './staffRegisterView';
import { keepStaffVersion } from './keepStaffVersion';
import { keptStaffRecord, refusedStaffRecord, type StaffKeeping } from './staffKeeping';
import { staffTables } from './staffStorage';
import type { StaffMember } from '$lib/data/staff/staffDetails';

/**
 * A director saves a person's record as a new version, whole, so a leaver is dated rather than deleted.
 * A login is linked once, to someone who has none yet; a linked login is never moved.
 */
export async function changeStaffRecord(
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	staffMemberId: string,
	input: Record<string, unknown>
): Promise<StaffKeeping> {
	const view = await openStaffRegister(supabase, keeper);
	if (!view.isDirector) return refusedStaffRecord(staffRecordRefusals.notADirector);
	const member = findReadableStaffMember(view, staffMemberId);
	if (member === null) return refusedStaffRecord(staffRecordRefusals.noSuchPerson);
	const details = validateStaffDetails(input);
	if (typeof details === 'string') return refusedStaffRecord(details);
	const newLogin = member.accountId === null ? readGivenLogin(input) : null;
	const managerRefusal = lineManagerRefusal(details, member.id, view.register);
	const refusal = managerRefusal ?? (await loginRefusal(supabase, keeper.organisationId, newLogin, view.register));
	if (refusal !== null) return refusedStaffRecord(refusal);
	await linkLogin(supabase, member, newLogin);
	await keepStaffVersion(supabase, member.id, details, keeper.accountId);
	return keptStaffRecord(member.id);
}

async function linkLogin(supabase: SupabaseClient, member: StaffMember, accountId: string | null): Promise<void> {
	if (accountId === null) return;
	const { error } = await supabase.from(staffTables.members).update({ account_id: accountId }).eq('id', member.id).is('account_id', null);
	if (error) throw error;
}

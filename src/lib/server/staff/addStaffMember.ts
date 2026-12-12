import type { SupabaseClient } from '@supabase/supabase-js';
import { validateStaffDetails } from '$lib/data/staff/validateStaffDetails';
import { staffRecordRefusals } from '$lib/data/staff/staffRefusals';
import { lineManagerRefusal, loginRefusal, readGivenLogin } from './staffRecordChecks';
import { openStaffRegister, type StaffKeeper } from './staffRegisterView';
import { keepStaffVersion } from './keepStaffVersion';
import { keptStaffRecord, refusedStaffRecord, type StaffKeeping } from './staffKeeping';
import { staffTables } from './staffStorage';

/** A director puts someone on the register, with their login where they have one. */
export async function addStaffMember(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<StaffKeeping> {
	const view = await openStaffRegister(supabase, keeper);
	if (!view.isDirector) return refusedStaffRecord(staffRecordRefusals.notADirector);
	const details = validateStaffDetails(input);
	if (typeof details === 'string') return refusedStaffRecord(details);
	const accountId = readGivenLogin(input);
	const managerRefusal = lineManagerRefusal(details, null, view.register);
	const refusal = managerRefusal ?? (await loginRefusal(supabase, keeper.organisationId, accountId, view.register));
	if (refusal !== null) return refusedStaffRecord(refusal);
	const staffMemberId = await putOnRegister(supabase, keeper, accountId);
	await keepStaffVersion(supabase, staffMemberId, details, keeper.accountId);
	return keptStaffRecord(staffMemberId);
}

async function putOnRegister(supabase: SupabaseClient, keeper: StaffKeeper, accountId: string | null): Promise<string> {
	const staffMemberId = crypto.randomUUID();
	const memberRow = { id: staffMemberId, organisation_id: keeper.organisationId, account_id: accountId, added_by: keeper.accountId };
	const { error } = await supabase.from(staffTables.members).insert(memberRow);
	if (error) throw error;
	return staffMemberId;
}

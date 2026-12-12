import type { SupabaseClient } from '@supabase/supabase-js';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { staffRecordRefusals as refusals } from '$lib/data/staff/staffRefusals';
import type { StaffDetails, StaffMember } from '$lib/data/staff/staffDetails';

/** Why the line manager cannot be kept: they must be someone else on the same register. */
export function lineManagerRefusal(details: StaffDetails, staffMemberId: string | null, register: StaffMember[]): string | null {
	const managerId = details.lineManagerId;
	if (managerId === null) return null;
	const isSomeoneElse = managerId !== staffMemberId;
	const isOnRegister = register.some((member) => member.id === managerId);
	if (isSomeoneElse && isOnRegister) return null;
	return refusals.managerNotOnRegister;
}

/** Why the login cannot be linked: it must be someone on the organisation, not already on the register. */
export async function loginRefusal(
	supabase: SupabaseClient,
	organisationId: string,
	accountId: string | null,
	register: StaffMember[]
): Promise<string | null> {
	if (accountId === null) return null;
	const people = await getMembersOfOrganisation(supabase, organisationId);
	if (!people.some((person) => person.id === accountId)) return refusals.loginNotOnOrganisation;
	if (register.some((member) => member.accountId === accountId)) return refusals.loginAlreadyOnRegister;
	return null;
}

/** The login given, or none when it was left out or blank. */
export function readGivenLogin(input: Record<string, unknown>): string | null {
	const given = input.accountId;
	if (typeof given !== 'string' || given.trim() === '') return null;
	return given.trim();
}

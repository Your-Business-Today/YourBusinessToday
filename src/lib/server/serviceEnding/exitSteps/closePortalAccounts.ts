import type { SupabaseClient } from '@supabase/supabase-js';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { removeOrganisationMember } from '$lib/server/organisations/removeOrganisationMember';
import type { OrganisationMember } from '$lib/server/organisations/organisationMemberRecord';
import { countOf } from '$lib/data/countOf';
import { exitStepLimits } from './exitStepRecord';

type StaffRow = { id: string };

/**
 * Takes the client's people off its organisation, so their portal accounts no longer reach it; Your Business Today's
 * own staff stay on it. Answers the record of who was taken off.
 */
export async function closePortalAccounts(service: SupabaseClient, organisationId: string): Promise<string> {
	const members = await getMembersOfOrganisation(service, organisationId);
	const staffIds = await readStaffAmong(service, members);
	const clientPeople = members.filter((member) => !staffIds.has(member.id));
	for (const person of clientPeople) await removeOrganisationMember(service, organisationId, person.id);
	return recordOfClosing(clientPeople);
}

async function readStaffAmong(service: SupabaseClient, members: OrganisationMember[]): Promise<Set<string>> {
	if (members.length === 0) return new Set();
	const ids = members.map((member) => member.id);
	const { data, error } = await service.from('profiles').select('id').in('id', ids).or('is_staff.eq.true,is_admin.eq.true');
	if (error !== null) throw error;
	return new Set(((data ?? []) as StaffRow[]).map((row) => row.id));
}

function recordOfClosing(closed: OrganisationMember[]): string {
	if (closed.length === 0) return 'No client accounts were left on the organisation to close.';
	const count = `${countOf(closed.length, 'portal account')} closed`;
	const named = `${count}: ${closed.map((person) => `${person.name} <${person.email}>`).join(', ')}.`;
	if (named.length <= exitStepLimits.longestDetail) return named;
	return `${count}.`;
}

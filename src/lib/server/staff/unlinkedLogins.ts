import type { SupabaseClient } from '@supabase/supabase-js';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import type { StaffLogin, StaffMember } from '$lib/data/staff/staffDetails';

/** The logins on the organisation that no record on its register holds yet, so one can be linked. */
export async function unlinkedLogins(supabase: SupabaseClient, organisationId: string, register: StaffMember[]): Promise<StaffLogin[]> {
	const people = await getMembersOfOrganisation(supabase, organisationId);
	const linked = new Set(register.map((member) => member.accountId));
	return people.filter((person) => !linked.has(person.id)).map((person) => ({ id: person.id, name: person.name }));
}

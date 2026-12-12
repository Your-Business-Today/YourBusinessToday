import type { SupabaseClient } from '@supabase/supabase-js';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { parseStaffDetails } from './staffMemberRecord';
import { readStaffVersions } from './readStaffRegister';
import type { StaffMember, StaffRecordVersion } from '$lib/data/staff/staffDetails';

export const savedBySomeoneGone = 'someone no longer on the organisation';

/** Every version of a person's record, newest first, each with who saved it: the record's audit trail. */
export async function readStaffHistory(supabase: SupabaseClient, member: StaffMember): Promise<StaffRecordVersion[]> {
	const versions = await readStaffVersions(supabase, [member.id]);
	const people = await getMembersOfOrganisation(supabase, member.organisationId);
	const names = new Map(people.map((person) => [person.id, person.name]));
	return versions.map((version) => ({
		...parseStaffDetails(version),
		savedAt: String(version.saved_at),
		savedByName: names.get(String(version.saved_by)) ?? savedBySomeoneGone
	}));
}

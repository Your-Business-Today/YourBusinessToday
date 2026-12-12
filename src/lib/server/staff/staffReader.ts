import type { SupabaseClient } from '@supabase/supabase-js';
import { getDirectorsOfOrganisation } from '$lib/server/boardroom/getDirectorsOfOrganisation';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { sittingSeatOf } from '$lib/data/boardroomDirector';
import type { StaffReader } from '$lib/data/staff/staffReach';

/** The person reading an organisation's register, and whether they sit as one of its directors while on it. */
export async function staffReaderFor(supabase: SupabaseClient, organisationId: string, accountId: string): Promise<StaffReader> {
	const directors = await getDirectorsOfOrganisation(supabase, organisationId);
	const seat = sittingSeatOf(directors, accountId);
	if (seat === null) return { accountId, isDirector: false };
	const people = await getMembersOfOrganisation(supabase, organisationId);
	const isOnOrganisation = people.some((person) => person.id === accountId);
	return { accountId, isDirector: isOnOrganisation };
}

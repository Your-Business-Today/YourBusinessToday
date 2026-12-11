import type { SupabaseClient } from '@supabase/supabase-js';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { getDirectorsOfOrganisation } from '$lib/server/boardroom/getDirectorsOfOrganisation';
import { sittingDirectors } from '$lib/data/boardroomDirector';
import type { ApproverRole } from '$lib/data/books/approvers/recordApprovers';

export type ApproverPeople = Record<ApproverRole, string[]>;

/** The names of the organisation's people who hold each role that can approve, as they stand now. */
export async function readApproverPeople(supabase: SupabaseClient, organisationId: string): Promise<ApproverPeople> {
	const [members, directors] = await Promise.all([
		getMembersOfOrganisation(supabase, organisationId),
		getDirectorsOfOrganisation(supabase, organisationId)
	]);
	const managers = members.filter((member) => member.isManager).map((member) => member.name);
	const sitting = sittingDirectors(directors).map((director) => director.name);
	return { nobody: [], manager: managers, director: sitting };
}

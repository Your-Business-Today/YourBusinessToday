import type { SupabaseClient } from '@supabase/supabase-js';
import { getMembersOfOrganisation } from '$lib/server/organisations/getMembersOfOrganisation';
import { getDirectorsOfOrganisation } from '$lib/server/boardroom/getDirectorsOfOrganisation';
import { sittingSeatOf } from '$lib/data/boardroomDirector';
import type { ApproverRole } from '$lib/data/books/approvers/recordApprovers';

type RoleHolder = { organisationId: string; accountId: string };

async function isManagerOf(supabase: SupabaseClient, holder: RoleHolder): Promise<boolean> {
	const members = await getMembersOfOrganisation(supabase, holder.organisationId);
	return members.some((member) => member.id === holder.accountId && member.isManager);
}

async function isDirectorOf(supabase: SupabaseClient, holder: RoleHolder): Promise<boolean> {
	const directors = await getDirectorsOfOrganisation(supabase, holder.organisationId);
	return sittingSeatOf(directors, holder.accountId) !== null;
}

const holdsRole: Record<ApproverRole, (supabase: SupabaseClient, holder: RoleHolder) => Promise<boolean>> = {
	nobody: async () => false,
	manager: isManagerOf,
	director: isDirectorOf
};

/** Whether the person holds the role on the organisation itself today: a manager on it, or a sitting director of it. */
export function holdsApproverRole(supabase: SupabaseClient, holder: RoleHolder, role: ApproverRole): Promise<boolean> {
	return holdsRole[role](supabase, holder);
}

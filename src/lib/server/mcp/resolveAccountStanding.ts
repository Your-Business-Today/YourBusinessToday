import { isAdmitted } from '$lib/server/admission/isAdmitted';
import { getMemberProjectIds } from '$lib/server/members/getMemberProjectIds';
import { getMembershipsForAccount } from '$lib/server/organisations/getMembershipsOfOrganisations';
import { getProjectIdsOwnedBy } from '$lib/server/projects/getProjectIdsOwnedBy';
import { heldOrganisationOf } from '$lib/server/selfDeclaredBusiness/selfDeclaredBusinessRecord';
import type { OrganisationMembership } from '$lib/data/organisationAccess';
import type { SupabaseClient } from '@supabase/supabase-js';

export type AccountStanding = {
	accountId: string;
	email: string;
	isAdmin: boolean;
	isStaff: boolean;
	ownedProjectIds: string[];
	memberProjectIds: string[];
	organisationMemberships: OrganisationMembership[];
	/** The business an account opened for itself and is held to until staff link it; absent for every other account. */
	heldOrganisationId?: string | null;
};

export async function resolveAccountStanding(
	supabase: SupabaseClient,
	accountId: string
): Promise<AccountStanding | null> {
	const { data, error } = await supabase
		.from('profiles')
		.select('email, is_staff, is_admin, is_restricted, created_at')
		.eq('id', accountId)
		.maybeSingle();
	if (error) throw error;
	if (data === null || data.is_restricted === true) return null;
	const isLetIn = await isAdmitted(supabase, { accountId, createdAt: data.created_at as string | null });
	if (!isLetIn) return null;
	return {
		accountId,
		email: data.email ?? '',
		isAdmin: data.is_admin === true,
		isStaff: data.is_staff === true || data.is_admin === true,
		ownedProjectIds: await getProjectIdsOwnedBy(supabase, accountId),
		memberProjectIds: await getMemberProjectIds(supabase, accountId),
		organisationMemberships: await getMembershipsForAccount(supabase, accountId),
		heldOrganisationId: await heldOrganisationOf(supabase, accountId)
	};
}

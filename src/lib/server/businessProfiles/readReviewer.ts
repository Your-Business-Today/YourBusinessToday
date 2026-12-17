import { isStaffMember } from '$lib/server/auth/requireOrganisationAccess';
import { requireUser } from '$lib/server/auth/requireUser';
import { getMembershipsForAccount } from '$lib/server/organisations/getMembershipsOfOrganisations';
import type { OrganisationVisitor } from '$lib/data/organisationAccess';

/** The signed-in person as a reviewer: who they are and the organisations they are on, whose profiles they cannot review. */
export async function readReviewer(locals: App.Locals): Promise<OrganisationVisitor> {
	const user = await requireUser(locals);
	const [isStaff, organisationMemberships] = await Promise.all([isStaffMember(locals), getMembershipsForAccount(locals.supabase, user.id)]);
	return { accountId: user.id, isStaff, organisationMemberships };
}

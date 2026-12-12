import { requireOrganisationModule } from '$lib/server/auth/requireOrganisationModule';
import type { StaffKeeper } from './staffRegisterView';

const staffModule = 'staff';

/** The signed-in person working on an organisation's register, once the Staff module lets them in. */
export async function staffKeeperFor(locals: App.Locals, organisationId: string): Promise<StaffKeeper> {
	const { organisation, user } = await requireOrganisationModule(locals, organisationId, staffModule);
	return { organisationId: organisation.id, accountId: user.id };
}

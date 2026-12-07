import { requireProjectAccess } from '$lib/server/auth/requireProjectAccess';
import { isStaffMember } from '$lib/server/auth/requireOrganisationAccess';

export const staffOnly = 'Only YBT staff answer a request that changes the design.';

/** The signed-in person answering requests on a project, when they are YBT staff; null for anyone else who reaches it. */
export async function staffAnsweringRequests(locals: App.Locals, projectId: string) {
	const { user } = await requireProjectAccess(locals, projectId);
	const isStaff = await isStaffMember(locals);
	return isStaff ? user : null;
}

import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { projectTypesOrNoneYet } from './projectTypesOrNoneYet';
import type { ProjectType } from '$lib/data/projectTypes/projectType';

/** What the project page needs of types: every type for the edit form, and whether the viewer may choose a reference. */
export type ProjectTypeStanding = { projectTypes: ProjectType[]; canChooseTypeReference: boolean };

export async function readProjectTypeStanding(locals: App.Locals): Promise<ProjectTypeStanding> {
	const flags = await getProfileFlags(locals.supabase);
	return {
		projectTypes: await projectTypesOrNoneYet(locals.supabase),
		canChooseTypeReference: flags.isStaff || flags.isAdmin
	};
}

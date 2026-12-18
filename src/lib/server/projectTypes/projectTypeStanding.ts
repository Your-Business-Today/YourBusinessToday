import { getProfileFlags } from '$lib/server/auth/getProfileFlags';
import { getAllProjectTypes } from './getAllProjectTypes';
import type { ProjectType } from '$lib/data/projectTypes/projectType';

/** What the project page needs of types: every type for the edit form, and whether the viewer may choose a reference. */
export type ProjectTypeStanding = { projectTypes: ProjectType[]; canChooseTypeReference: boolean };

export async function readProjectTypeStanding(locals: App.Locals): Promise<ProjectTypeStanding> {
	const flags = await getProfileFlags(locals.supabase);
	return {
		projectTypes: await getAllProjectTypes(locals.supabase),
		canChooseTypeReference: flags.isStaff || flags.isAdmin
	};
}

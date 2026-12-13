import { changeProjectOrganisation } from '$lib/server/organisations/changeProjectOrganisation';
import { setProjectType } from '$lib/server/projectTypes/projectTypeCommands';
import { updateProjectDetails, type ProjectDetailsUpdate } from './updateProjectDetails';
import type { Project } from './projectRecord';

const projectTypeField = 'projectType';

/** Saves the project edit form: its type, its details, then its organisation; answers why not when one cannot change. */
export async function saveProjectDetails(
	locals: App.Locals,
	project: Project,
	edit: ProjectDetailsUpdate,
	formData: FormData
): Promise<string | null> {
	const typeRefusal = await changeProjectType(locals, project, formData);
	if (typeRefusal !== null) return typeRefusal;
	await updateProjectDetails(locals.supabase, project.id, edit);
	return changeProjectOrganisation(locals.supabase, project, formData);
}

/** The form offers a type only once there are types, so a form without the field leaves the type as it is. */
async function changeProjectType(locals: App.Locals, project: Project, formData: FormData): Promise<string | null> {
	if (!formData.has(projectTypeField)) return null;
	const typeKey = String(formData.get(projectTypeField) ?? '').trim();
	return setProjectType(locals.supabase, project, typeKey);
}

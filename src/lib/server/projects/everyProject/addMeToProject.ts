import { addProjectMember } from '$lib/server/members/addProjectMember';
import { getProject } from '$lib/server/projects/getProject';
import { validateRecordId } from '$lib/data/isUuid';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who is asking to be added, as the site or the connector knows them. */
export type AddMeAsker = { accountId: string; isAdmin: boolean };

export type AddMeOutcome = { projectName: string } | { refusal: string };

export const onlyAdministratorsAddThemselves =
	'Only an administrator can add themselves to a project. Ask someone on the project to invite you.';
export const noProjectWithThatId = 'No project has that id. Call list_projects: an administrator sees every project there.';

/**
 * An administrator asked to be put on a project, so they are, at once and with no approval.
 * Written with the service client, since the administrator is not on the project yet.
 */
export async function addMeToProject(supabase: SupabaseClient, asker: AddMeAsker, projectId: string): Promise<AddMeOutcome> {
	if (!asker.isAdmin) return { refusal: onlyAdministratorsAddThemselves };
	const idRefusal = validateRecordId('projectId', projectId);
	if (idRefusal !== null) return { refusal: idRefusal };
	const project = await getProject(supabase, projectId);
	if (project === null) return { refusal: noProjectWithThatId };
	const isAlreadyTheirs = project.ownerId === asker.accountId;
	if (!isAlreadyTheirs) await addProjectMember(supabase, project.id, asker.accountId, asker.accountId);
	return { projectName: project.name };
}

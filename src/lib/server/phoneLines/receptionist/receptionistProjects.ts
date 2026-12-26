import type { SupabaseClient } from '@supabase/supabase-js';
import type { ReceptionistProject } from '$lib/data/phoneLines/receptionist/lineReceptionist';
import { getProjectsOfOrganisation } from '$lib/server/projects/getProjectsOfOrganisation';

/** Every project the requests callers make of these companies may be raised on. */
export async function readReceptionistProjects(supabase: SupabaseClient, organisationIds: string[]): Promise<ReceptionistProject[]> {
	const companies = [...new Set(organisationIds)];
	const projectsByCompany = await Promise.all(
		companies.map(async (organisationId) => {
			const projects = await getProjectsOfOrganisation(supabase, organisationId);
			return projects.map(({ id, name }) => ({ id, name, organisationId }));
		})
	);
	return projectsByCompany.flat();
}

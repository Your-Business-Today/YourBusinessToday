import type { SupabaseClient } from '@supabase/supabase-js';
import { getMemberProjectIds } from '$lib/server/members/getMemberProjectIds';
import { getOwnedProjects } from '$lib/server/projects/getOwnedProjects';
import { organisationNamesById } from './organisationNamesById';
import { parseProjectRecord, type Project } from '$lib/server/projects/projectRecord';

/** A project on a person's board, with the name of the company it is for. */
export type BoardProject = { project: Project; companyName: string };

/** Every project a person owns or is on, whatever its status, those they own first: a board leaves nothing out. */
export async function getProjectsOnBoard(supabase: SupabaseClient, accountId: string): Promise<BoardProject[]> {
	const [ownedProjects, memberProjectIds] = await Promise.all([getOwnedProjects(supabase, accountId), getMemberProjectIds(supabase, accountId)]);
	const ownedIds = new Set(ownedProjects.map((project) => project.id));
	const teamProjects = await getProjectsById(supabase, memberProjectIds.filter((id) => !ownedIds.has(id)));
	const projects = [...ownedProjects, ...teamProjects];
	const companyNames = await organisationNamesById(supabase, projects);
	return projects.map((project) => ({ project, companyName: companyNames.get(project.organisationId ?? '') ?? '' }));
}

async function getProjectsById(supabase: SupabaseClient, projectIds: string[]): Promise<Project[]> {
	if (projectIds.length === 0) return [];
	const { data, error } = await supabase.from('projects').select('*').in('id', projectIds);
	if (error) throw error;
	const projects = data.map(parseProjectRecord);
	const placeOf = (project: Project) => projectIds.indexOf(project.id);
	return projects.sort((left, right) => placeOf(left) - placeOf(right));
}

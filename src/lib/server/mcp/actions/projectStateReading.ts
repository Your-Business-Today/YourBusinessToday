import type { SupabaseClient } from '@supabase/supabase-js';
import { describeProjectState } from './describeProjectState';
import { readProjectStanding } from '$lib/server/projects/readProjectStanding';
import type { Project } from '$lib/server/projects/projectRecord';

/** How one project stands now, as read_project_state gives it and the project card shows it. */
export async function describeHowProjectStands(supabase: SupabaseClient, project: Project, now: Date): Promise<string> {
	const { state, people } = await readProjectStanding(supabase, project.id, now);
	return describeProjectState({ projectName: project.name, state, people, now }).join('\n');
}

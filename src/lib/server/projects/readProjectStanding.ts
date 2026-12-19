import type { SupabaseClient } from '@supabase/supabase-js';
import { getGoalsForProject } from '$lib/server/goals/getGoalsForProject';
import { getPeopleOnProject } from '$lib/server/members/getPeopleOnProject';
import { getTasksForProject } from './getTasksForProject';
import { getTaskTurns } from '$lib/server/conversations/conversationTurns';
import { isTaskDone } from '$lib/data/taskStatus';
import { projectStateOf, type ProjectState } from './projectState';
import type { ProjectPerson } from '$lib/server/members/projectPersonRecord';

/** How one project stands, with the people on it to name who it waits on and how many of its tasks are still open. */
export type ProjectStanding = { state: ProjectState; people: ProjectPerson[]; openTaskCount: number };

/** The one reading behind read_project_state, the project card and a person's board, so the three never disagree. */
export async function readProjectStanding(supabase: SupabaseClient, projectId: string, now: Date): Promise<ProjectStanding> {
	const [tasks, goals, people] = await Promise.all([
		getTasksForProject(supabase, projectId),
		getGoalsForProject(supabase, projectId),
		getPeopleOnProject(supabase, projectId)
	]);
	const turnsByTask = await getTaskTurns(supabase, tasks.map((task) => task.id));
	const state = projectStateOf({ tasks, goals, turnsByTask, now });
	const openTaskCount = tasks.filter((task) => !isTaskDone(task.status)).length;
	return { state, people, openTaskCount };
}

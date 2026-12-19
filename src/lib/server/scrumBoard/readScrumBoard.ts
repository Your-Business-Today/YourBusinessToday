import type { SupabaseClient } from '@supabase/supabase-js';
import { shownLiveSince } from '$lib/data/buildStage';
import { getRecentDoneTimes } from './getRecentDoneTimes';
import { scrumBoardOf } from './scrumBoardOf';
import type { BuildFacts } from '$lib/server/lifecycle/buildFacts';
import type { Goal } from '$lib/server/goals/goalRecord';
import type { ProjectTask } from '$lib/server/projects/taskRecord';
import type { ScrumBoard } from '$lib/data/scrumBoard';

/** What a project holds to be built: its tasks, and the goals they count toward. */
export type ProjectBacklog = { projectTasks: ProjectTask[]; goals: Goal[] };

/** The project's Development side as a scrum board, read with when its recently finished tasks were marked done. */
export async function readScrumBoard(
	supabase: SupabaseClient,
	projectId: string,
	backlog: ProjectBacklog,
	build: BuildFacts
): Promise<ScrumBoard> {
	const now = new Date();
	const doneAtByTask = await getRecentDoneTimes(supabase, projectId, shownLiveSince(now));
	return scrumBoardOf({ ...build, ...backlog, doneAtByTask, now });
}

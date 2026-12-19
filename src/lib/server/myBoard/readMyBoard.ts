import type { SupabaseClient } from '@supabase/supabase-js';
import { boardLineOfIdea, boardLineOfProject } from './boardLine';
import { findIdeasHadBy } from '$lib/server/ideas/keptIdeas';
import { findProjectsHeldAsIdeas } from '$lib/server/ideas/projectsHeldAsIdeas';
import { getProjectsOnBoard, type BoardProject } from './getProjectsOnBoard';
import { inBoardOrder, type BoardLine } from '$lib/data/boardStanding';
import { readProjectStanding } from '$lib/server/projects/readProjectStanding';

/** A person's board: one line for every project they own or are on and every idea they had, what most needs a look first. */
export async function readMyBoard(supabase: SupabaseClient, accountId: string, now: Date): Promise<BoardLine[]> {
	const [projects, heldAsIdeas, ideas] = await Promise.all([
		getProjectsOnBoard(supabase, accountId),
		findProjectsHeldAsIdeas(supabase),
		findIdeasHadBy(supabase, accountId)
	]);
	const projectLines = await Promise.all(projects.map(({ project, companyName }) => projectLineOf(supabase, { project, companyName }, heldAsIdeas.has(project.id), now)));
	return inBoardOrder([...projectLines, ...ideas.map(boardLineOfIdea)]);
}

async function projectLineOf(supabase: SupabaseClient, { project, companyName }: BoardProject, isHeldAsIdea: boolean, now: Date): Promise<BoardLine> {
	const standing = await readProjectStanding(supabase, project.id, now);
	return boardLineOfProject({ project, companyName, isHeldAsIdea, ...standing });
}

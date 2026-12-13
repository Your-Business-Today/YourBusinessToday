import { isUuid } from '$lib/data/isUuid';
import { getProject } from '$lib/server/projects/getProject';
import { addIdea, changeIdea, removeIdea } from './ideaCommands';
import { moveProjectToIdeas, promoteIdea } from './ideaProjectCommands';
import { ideaPress } from './ideaPress';
import { moveIdeaInRanking } from './ideaRankCommands';
import { ideaAdded, ideaDeleted, ideaMoved, ideaSaved, movedToIdeas, noProjectToMove, promotedWords } from './ideaWords';
import type { MovedProject } from './ideaProjectCommands';
import type { SupabaseClient } from '@supabase/supabase-js';

export const ideaFormFields = { ideaId: 'ideaId', projectId: 'projectId' } as const;

function idOf(input: Record<string, unknown>, field: string): string {
	return String(input[field] ?? '');
}

/** Row level security hides a project from anyone not on it, so only a project the person is on moves. */
async function moveProjectTheyReach(supabase: SupabaseClient, accountId: string, input: Record<string, unknown>): Promise<MovedProject | string> {
	const projectId = idOf(input, ideaFormFields.projectId);
	if (!isUuid(projectId)) return noProjectToMove;
	const project = await getProject(supabase, projectId);
	if (project === null) return noProjectToMove;
	return moveProjectToIdeas(supabase, accountId, project, input);
}

/** Every press of the Ideas page, each through the command the connector's action runs. */
export const ideaPresses = {
	addIdea: ideaPress(addIdea, () => ideaAdded),
	changeIdea: ideaPress((supabase, _accountId, input) => changeIdea(supabase, idOf(input, ideaFormFields.ideaId), input), () => ideaSaved),
	deleteIdea: ideaPress((supabase, _accountId, input) => removeIdea(supabase, idOf(input, ideaFormFields.ideaId)), () => ideaDeleted),
	promoteIdea: ideaPress((supabase, accountId, input) => promoteIdea(supabase, accountId, idOf(input, ideaFormFields.ideaId), new Date()), promotedWords),
	moveProjectToIdeas: ideaPress(moveProjectTheyReach, (moved) => movedToIdeas(moved.projectName)),
	moveIdea: ideaPress((supabase, _accountId, input) => moveIdeaInRanking(supabase, input), () => ideaMoved)
};

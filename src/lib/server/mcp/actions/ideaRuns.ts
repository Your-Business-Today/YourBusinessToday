import { isIdeaCategory } from '$lib/data/ideas/ideaRules';
import { addIdea, changeIdea, removeIdea } from '$lib/server/ideas/ideaCommands';
import { moveProjectToIdeas, promoteIdea } from '$lib/server/ideas/ideaProjectCommands';
import { moveIdeaInRanking } from '$lib/server/ideas/ideaRankCommands';
import { ideaAdded, ideaDeleted, ideaMoved, ideaSaved, movedToIdeas, onlyItsPeoplePromote, promotedWords, unknownIdea } from '$lib/server/ideas/ideaWords';
import { findIdea, findIdeas } from '$lib/server/ideas/keptIdeas';
import { readOptionalText, readText } from '../actionTypes';
import { canReachProject, noReachableProject, reachableProject } from '../projectAccess';
import { describeIdea, describeIdeas } from './describeIdeas';
import type { McpAction } from '../actionTypes';

type IdeaRun = McpAction['run'];

const ideaId = 'ideaId';

export const listIdeasRun: IdeaRun = async (caller, input) => {
	const category = readOptionalText(input, 'category');
	const ideas = await findIdeas(caller.supabase);
	if (category === null) return describeIdeas(ideas);
	if (!isIdeaCategory(category)) return 'category names no category of idea. Leave it out to list them all.';
	return describeIdeas(ideas.filter((idea) => idea.category === category));
};

export const readIdeaRun: IdeaRun = async (caller, input) => {
	const ideas = await findIdeas(caller.supabase);
	const place = ideas.findIndex((idea) => idea.id === readText(input, ideaId));
	if (place === -1) return unknownIdea;
	return describeIdea(ideas[place], place + 1);
};

export const addIdeaRun: IdeaRun = async (caller, input) => {
	const kept = await addIdea(caller.supabase, caller.accountId, input);
	if (typeof kept === 'string') return kept;
	return `${ideaAdded} ideaId ${kept.ideaId}.`;
};

export const updateIdeaRun: IdeaRun = async (caller, input) => {
	const { ideaId: givenId, ...written } = input;
	const kept = await changeIdea(caller.supabase, String(givenId ?? '').trim(), written);
	if (typeof kept === 'string') return kept;
	return `${ideaSaved} ideaId ${kept.ideaId}.`;
};

export const deleteIdeaRun: IdeaRun = async (caller, input) => {
	const kept = await removeIdea(caller.supabase, readText(input, ideaId));
	if (typeof kept === 'string') return kept;
	return ideaDeleted;
};

export const moveProjectToIdeasRun: IdeaRun = async (caller, input) => {
	const project = await reachableProject(caller, readText(input, 'projectId'));
	if (project === null) return noReachableProject;
	const moved = await moveProjectToIdeas(caller.supabase, caller.accountId, project, input);
	if (typeof moved === 'string') return moved;
	return `${movedToIdeas(moved.projectName)} ideaId ${moved.ideaId}.`;
};

/** The connector reads past row level security, so it checks itself that the promoter is on the project an idea holds. */
export const promoteIdeaRun: IdeaRun = async (caller, input) => {
	const idea = await findIdea(caller.supabase, readText(input, ideaId));
	if (idea === null) return unknownIdea;
	const isTheirsToPromote = idea.projectId === null || canReachProject(caller, idea.projectId);
	if (!isTheirsToPromote) return onlyItsPeoplePromote;
	const promoted = await promoteIdea(caller.supabase, caller.accountId, idea.id, new Date());
	if (typeof promoted === 'string') return promoted;
	return `${promotedWords(promoted)} projectId ${promoted.projectId}.`;
};

export const moveIdeaRun: IdeaRun = async (caller, input) => {
	const kept = await moveIdeaInRanking(caller.supabase, input);
	if (typeof kept === 'string') return kept;
	return `${ideaMoved} list_ideas gives the ranking now.`;
};

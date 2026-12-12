import { validateIdea, ideaFields } from '$lib/data/ideas/validateIdea';
import { onHoldProjectStatus, statusForNewProject } from '$lib/data/projectStatus';
import { createProject } from '$lib/server/projects/createProject';
import { ideaWriterOf, type KeptIdea } from './ideaCommands';
import { keepIdea, keepIdeaPromoted, keepIdeaWaitingAgain } from './keepIdeaRows';
import { findIdea, findIdeaRowOfProject } from './keptIdeas';
import { onlyOnHoldMoves, onlyItsPeoplePromote, projectAlreadyIdea, unknownIdea } from './ideaWords';
import type { Idea, IdeaDraft } from '$lib/data/ideas/idea';
import type { Project } from '$lib/server/projects/projectRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The project an idea became, and whether it was a project before. */
export type PromotedIdea = { projectId: string; projectName: string; wasProjectBefore: boolean };

/** The idea a project becomes: its name and description unless the person writes them afresh, and the category they give. */
function ideaOfProject(project: Project, input: Record<string, unknown>): IdeaDraft | string {
	const written = (field: string) => String(input[field] ?? '').trim();
	const summary = written(ideaFields.summary) || project.name;
	const details = written(ideaFields.details) || project.description;
	return validateIdea({ summary, details, category: input.category });
}

/** The idea a project was moved to, and the project by name. */
export type MovedProject = KeptIdea & { projectName: string };

/** Moves a project on hold to Ideas: it leaves the lists of projects and keeps everything it holds. */
export async function moveProjectToIdeas(supabase: SupabaseClient, accountId: string, project: Project, input: Record<string, unknown>): Promise<MovedProject | string> {
	if (project.status !== onHoldProjectStatus) return onlyOnHoldMoves(project.name);
	const draft = ideaOfProject(project, input);
	if (typeof draft === 'string') return draft;
	const kept = await findIdeaRowOfProject(supabase, project.id);
	if (kept?.isWaiting === true) return projectAlreadyIdea;
	const ideaId = kept === null ? await keepIdea(supabase, draft, await ideaWriterOf(supabase, accountId), project.id) : kept.ideaId;
	if (kept !== null) await keepIdeaWaitingAgain(supabase, ideaId, draft);
	return { ideaId, projectName: project.name };
}

/** Puts the project an idea held back in Scoping and gives its name; null when the promoter cannot reach it. */
async function reopenProject(supabase: SupabaseClient, projectId: string): Promise<string | null> {
	const { data, error } = await supabase.from('projects').update({ status: statusForNewProject }).eq('id', projectId).select('name').maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return String(data.name);
}

async function projectBackFromIdea(supabase: SupabaseClient, projectId: string): Promise<PromotedIdea | string> {
	const projectName = await reopenProject(supabase, projectId);
	if (projectName === null) return onlyItsPeoplePromote;
	return { projectId, projectName, wasProjectBefore: true };
}

async function projectFromIdea(supabase: SupabaseClient, accountId: string, idea: Idea): Promise<PromotedIdea> {
	const seed = { name: idea.summary, description: idea.details, organisationId: null, ownerId: accountId, createdBy: accountId };
	return { projectId: await createProject(supabase, seed), projectName: idea.summary, wasProjectBefore: false };
}

/** Promotes an idea to a project in Scoping: the project it was comes back as it was, and a new idea becomes a new project of the promoter's. */
export async function promoteIdea(supabase: SupabaseClient, accountId: string, ideaId: string, now: Date): Promise<PromotedIdea | string> {
	const idea = await findIdea(supabase, ideaId);
	if (idea === null) return unknownIdea;
	const promoted = idea.projectId === null ? await projectFromIdea(supabase, accountId, idea) : await projectBackFromIdea(supabase, idea.projectId);
	if (typeof promoted === 'string') return promoted;
	await keepIdeaPromoted(supabase, ideaId, promoted.projectId, now);
	return promoted;
}

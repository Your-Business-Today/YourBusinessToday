import { validateIdea } from '$lib/data/ideas/validateIdea';
import { wasProject } from '$lib/data/ideas/idea';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { discardIdea, keepIdea, rewriteIdea, type IdeaWriter } from './keepIdeaRows';
import { findIdea } from './keptIdeas';
import { ideaHoldsProject, unknownIdea } from './ideaWords';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The idea a command wrote to. */
export type KeptIdea = { ideaId: string };

export async function ideaWriterOf(supabase: SupabaseClient, accountId: string): Promise<IdeaWriter> {
	return { accountId, name: await getDisplayNameOf(supabase, accountId) };
}

/** Adds an idea as written: its summary, its detailed information and the kind of software it is. */
export async function addIdea(supabase: SupabaseClient, accountId: string, input: Record<string, unknown>): Promise<KeptIdea | string> {
	const draft = validateIdea(input);
	if (typeof draft === 'string') return draft;
	const writer = await ideaWriterOf(supabase, accountId);
	return { ideaId: await keepIdea(supabase, draft, writer, null) };
}

/** Rewrites a waiting idea with what is written now; a field left out stays as it was. */
export async function changeIdea(supabase: SupabaseClient, ideaId: string, input: Record<string, unknown>): Promise<KeptIdea | string> {
	const idea = await findIdea(supabase, ideaId);
	if (idea === null) return unknownIdea;
	const draft = validateIdea({ summary: idea.summary, details: idea.details, category: idea.category, ...input });
	if (typeof draft === 'string') return draft;
	await rewriteIdea(supabase, ideaId, draft);
	return { ideaId };
}

/** Deletes a waiting idea; one that was a project holds that project's work, so it is promoted, never deleted. */
export async function removeIdea(supabase: SupabaseClient, ideaId: string): Promise<KeptIdea | string> {
	const idea = await findIdea(supabase, ideaId);
	if (idea === null) return unknownIdea;
	if (wasProject(idea)) return ideaHoldsProject;
	await discardIdea(supabase, ideaId);
	return { ideaId };
}

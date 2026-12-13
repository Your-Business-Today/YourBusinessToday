import { bottomIdeaPriority, ideasTable } from './keptIdeas';
import type { IdeaDraft } from '$lib/data/ideas/idea';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who had an idea, by account and by name as it stood. */
export type IdeaWriter = { accountId: string; name: string };

/** Keeps a new idea at the bottom of the ranking, for a project when it was one, and gives its id. */
export async function keepIdea(supabase: SupabaseClient, draft: IdeaDraft, writer: IdeaWriter, projectId: string | null): Promise<string> {
	const priority = await bottomIdeaPriority(supabase);
	const row = { ...draft, had_by: writer.accountId, had_by_name: writer.name, project_id: projectId, priority };
	const { data, error } = await supabase.from(ideasTable).insert(row).select('id').single();
	if (error) throw error;
	return String(data.id);
}

export async function rewriteIdea(supabase: SupabaseClient, ideaId: string, draft: IdeaDraft): Promise<void> {
	const { error } = await supabase.from(ideasTable).update(draft).eq('id', ideaId);
	if (error) throw error;
}

/** Puts a promoted project's idea back on the Ideas page, as it is written now, at the bottom of the ranking. */
export async function keepIdeaWaitingAgain(supabase: SupabaseClient, ideaId: string, draft: IdeaDraft): Promise<void> {
	const priority = await bottomIdeaPriority(supabase);
	const { error } = await supabase.from(ideasTable).update({ ...draft, promoted_at: null, priority }).eq('id', ideaId);
	if (error) throw error;
}

/** Marks an idea as the project it became: it leaves the Ideas page and stays on record. */
export async function keepIdeaPromoted(supabase: SupabaseClient, ideaId: string, projectId: string, now: Date): Promise<void> {
	const { error } = await supabase.from(ideasTable).update({ project_id: projectId, promoted_at: now.toISOString() }).eq('id', ideaId);
	if (error) throw error;
}

export async function discardIdea(supabase: SupabaseClient, ideaId: string): Promise<void> {
	const { error } = await supabase.from(ideasTable).delete().eq('id', ideaId);
	if (error) throw error;
}

/** Numbers the waiting ideas from 1 in the order given, the best first. */
export async function keepIdeaRanking(supabase: SupabaseClient, rankedIds: string[]): Promise<void> {
	const renumbered = rankedIds.map((ideaId, place) => supabase.from(ideasTable).update({ priority: place + 1 }).eq('id', ideaId));
	const answers = await Promise.all(renumbered);
	const failure = answers.find((answer) => answer.error !== null);
	if (failure?.error) throw failure.error;
}

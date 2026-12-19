import type { Idea } from '$lib/data/ideas/idea';
import type { IdeaCategory } from '$lib/data/ideas/ideaRules';
import type { SupabaseClient } from '@supabase/supabase-js';

export const ideasTable = 'ideas';

const ideaColumns = 'id, summary, details, category, had_by_name, project_id, created_at';

function ideaOf(row: Record<string, unknown>): Idea {
	const projectId = row.project_id === null ? null : String(row.project_id);
	return {
		id: String(row.id),
		summary: String(row.summary),
		details: String(row.details),
		category: row.category as IdeaCategory,
		hadByName: String(row.had_by_name),
		projectId,
		createdAt: String(row.created_at)
	};
}

/** Every idea still waiting, in priority order, the best first; none until migrations 0368 and 0370 have run. */
export async function findIdeas(supabase: SupabaseClient): Promise<Idea[]> {
	const waiting = supabase.from(ideasTable).select(ideaColumns).is('promoted_at', null);
	const { data, error } = await waiting.order('priority', { ascending: true, nullsFirst: false }).order('created_at', { ascending: false });
	if (error) throw error;
	return data.map(ideaOf);
}

/** The priority a newly waiting idea takes: below every idea waiting now. */
export async function bottomIdeaPriority(supabase: SupabaseClient): Promise<number> {
	const { data, error } = await supabase.from(ideasTable).select('priority').is('promoted_at', null);
	if (error) throw error;
	const priorities = data.map((row) => Number(row.priority ?? 0));
	return Math.max(0, ...priorities) + 1;
}

/** One waiting idea, or null when none has that id. */
export async function findIdea(supabase: SupabaseClient, ideaId: string): Promise<Idea | null> {
	const ideas = await findIdeas(supabase);
	return ideas.find((idea) => idea.id === ideaId) ?? null;
}

/** A row kept for a project, waiting or promoted: a project has one idea row for good. */
export type IdeaRowOfProject = { ideaId: string; isWaiting: boolean };

export async function findIdeaRowOfProject(supabase: SupabaseClient, projectId: string): Promise<IdeaRowOfProject | null> {
	const { data, error } = await supabase.from(ideasTable).select('id, promoted_at').eq('project_id', projectId).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return { ideaId: String(data.id), isWaiting: data.promoted_at === null };
}

/** The ideas a person had that are still waiting and were never a project: a project held as an idea is listed as that project. */
export async function findIdeasHadBy(supabase: SupabaseClient, accountId: string): Promise<Idea[]> {
	const waiting = supabase.from(ideasTable).select(ideaColumns).is('promoted_at', null).is('project_id', null);
	const { data, error } = await waiting.eq('had_by', accountId).order('created_at', { ascending: true });
	if (error) throw error;
	return data.map(ideaOf);
}

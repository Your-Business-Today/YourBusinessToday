import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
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

/** Every idea still waiting, the newest first; none until migration 0368 has run. */
export async function findIdeas(supabase: SupabaseClient): Promise<Idea[]> {
	const { data, error } = await supabase.from(ideasTable).select(ideaColumns).is('promoted_at', null).order('created_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return data.map(ideaOf);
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

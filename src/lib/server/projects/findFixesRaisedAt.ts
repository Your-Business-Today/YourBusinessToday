import type { SupabaseClient } from '@supabase/supabase-js';
import { bugFixTitlePrefix } from '$lib/data/userStoryRule';
import { readEveryRow } from '$lib/server/schema/readEveryRow';

/** When each fix on the project was raised: every task titled as a bug fix, whatever became of it. */
export async function findFixesRaisedAt(supabase: SupabaseClient, projectId: string): Promise<string[]> {
	const rows = await readEveryRow((firstRow, lastRow) =>
		supabase
			.from('tasks')
			.select('id, created_at')
			.eq('project_id', projectId)
			.ilike('title', `${bugFixTitlePrefix}%`)
			.order('id', { ascending: true })
			.range(firstRow, lastRow)
	);
	return rows.map((row) => row.created_at as string);
}

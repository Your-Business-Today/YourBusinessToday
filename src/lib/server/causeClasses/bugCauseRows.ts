import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { SupabaseClient } from '@supabase/supabase-js';

/** A top level task as the cause counts and the repeat check read it. */
export type BugCauseRow = {
	id: string;
	title: string;
	branchName: string;
	status: string;
	causeClassId: string | null;
	createdAt: string;
	stagedAt: string | null;
};

const bugCauseColumns = 'id, title, branch_name, status, cause_class_id, created_at, staged_at';
const bugTitlePattern = 'FIX:%';

/** Every top level FIX task of a project; none until migration 0297 has run. */
export async function getBugCauseRows(supabase: SupabaseClient, projectId: string): Promise<BugCauseRow[]> {
	const { data, error } = await supabase
		.from('tasks')
		.select(bugCauseColumns)
		.eq('project_id', projectId)
		.is('parent_task_id', null)
		.ilike('title', bugTitlePattern);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data ?? []).map(parseBugCauseRow);
}

function parseBugCauseRow(row: Record<string, unknown>): BugCauseRow {
	return {
		id: row.id as string,
		title: row.title as string,
		branchName: (row.branch_name as string) ?? '',
		status: row.status as string,
		causeClassId: (row.cause_class_id as string) ?? null,
		createdAt: row.created_at as string,
		stagedAt: (row.staged_at as string) ?? null
	};
}

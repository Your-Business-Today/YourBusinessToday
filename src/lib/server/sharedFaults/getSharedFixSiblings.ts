import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { SharedFixSibling } from '$lib/data/sharedFaults/sharedFault';
import type { SupabaseClient } from '@supabase/supabase-js';

type SiblingRow = { id: string; title: string; status: string; project_id: string; projects: { name: string } | null };

const noSiblings: SharedFixSibling[] = [];

/** The other FIXes of the same shared fault, on the other products of the type, by project name; none before 0401. */
export async function getSharedFixSiblings(supabase: SupabaseClient, taskId: string): Promise<SharedFixSibling[]> {
	const own = await supabase.from('tasks').select('shared_fault_id').eq('id', taskId).maybeSingle();
	if (isSchemaNotYetMigrated(own.error)) return noSiblings;
	if (own.error) throw own.error;
	const ownRow = own.data as { shared_fault_id: string | null } | null;
	const sharedFaultId = ownRow === null ? null : ownRow.shared_fault_id;
	if (sharedFaultId === null) return noSiblings;
	const { data, error } = await supabase
		.from('tasks')
		.select('id, title, status, project_id, projects(name)')
		.eq('shared_fault_id', sharedFaultId)
		.neq('id', taskId);
	if (error) throw error;
	return (data as unknown as SiblingRow[]).map(parseSiblingRow).sort((one, other) => one.projectName.localeCompare(other.projectName));
}

function parseSiblingRow(row: SiblingRow): SharedFixSibling {
	const project = row.projects;
	return { taskId: row.id, title: row.title, status: row.status, projectId: row.project_id, projectName: project?.name ?? '' };
}

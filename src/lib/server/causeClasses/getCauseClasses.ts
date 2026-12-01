import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { parseCauseClass, type CauseClass } from '$lib/data/causeClass';
import type { SupabaseClient } from '@supabase/supabase-js';

export const causeClassTable = 'project_cause_classes';
export const causeClassColumns = 'id, project_id, name, description';

/** A project's cause classes, in the order they were added; none until migration 0297 has run. */
export async function getCauseClasses(supabase: SupabaseClient, projectId: string): Promise<CauseClass[]> {
	const { data, error } = await supabase
		.from(causeClassTable)
		.select(causeClassColumns)
		.eq('project_id', projectId)
		.order('created_at');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data ?? []).map(parseCauseClass);
}

import { parseCauseClass, type CauseClass } from '$lib/data/causeClass';
import { causeClassColumns, causeClassTable } from './getCauseClasses';
import type { SupabaseClient } from '@supabase/supabase-js';

export async function addCauseClass(
	supabase: SupabaseClient,
	projectId: string,
	name: string,
	description: string
): Promise<CauseClass> {
	const { data, error } = await supabase
		.from(causeClassTable)
		.insert({ project_id: projectId, name, description })
		.select(causeClassColumns)
		.single();
	if (error) throw error;
	return parseCauseClass(data);
}

export async function setTaskCauseClass(supabase: SupabaseClient, taskId: string, causeClassId: string): Promise<void> {
	const { error } = await supabase.from('tasks').update({ cause_class_id: causeClassId }).eq('id', taskId);
	if (error) throw error;
}

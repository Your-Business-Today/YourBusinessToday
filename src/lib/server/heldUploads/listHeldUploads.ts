import type { SupabaseClient } from '@supabase/supabase-js';
import { hasArrived, heldUploadsTable, parseHeldUploadRecord, type ArrivedUpload } from './heldUploadRecord';

/** Every file that has arrived in this person's chat box and is not yet on a task, oldest first. */
export async function listHeldUploads(
	supabase: SupabaseClient,
	heldFor: string
): Promise<ArrivedUpload[]> {
	const { data, error } = await supabase
		.from(heldUploadsTable)
		.select('*')
		.eq('held_for', heldFor)
		.not('recorded_at', 'is', null)
		.is('filed_at', null)
		.order('created_at');
	if (error) throw error;
	return data.map(parseHeldUploadRecord).filter(hasArrived);
}

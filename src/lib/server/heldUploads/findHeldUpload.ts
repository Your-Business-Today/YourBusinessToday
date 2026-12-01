import type { SupabaseClient } from '@supabase/supabase-js';
import { heldUploadsTable, parseHeldUploadRecord, type HeldUpload } from './heldUploadRecord';

/** The held upload with that id, if it is held for this person. */
export async function findHeldUpload(
	supabase: SupabaseClient,
	heldFor: string,
	uploadId: string
): Promise<HeldUpload | null> {
	const { data, error } = await supabase
		.from(heldUploadsTable)
		.select('*')
		.eq('id', uploadId)
		.eq('held_for', heldFor)
		.maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return parseHeldUploadRecord(data);
}

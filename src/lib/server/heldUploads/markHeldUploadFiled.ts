import type { SupabaseClient } from '@supabase/supabase-js';
import { heldUploadsTable } from './heldUploadRecord';

/** Marks a held upload filed once it is kept somewhere, so it is offered for filing no more. */
export async function markHeldUploadFiled(supabase: SupabaseClient, uploadId: string): Promise<void> {
	const { error } = await supabase.from(heldUploadsTable).update({ filed_at: new Date().toISOString() }).eq('id', uploadId).is('filed_at', null);
	if (error) throw error;
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { insertContextFile } from './contextWriter';
import { markHeldUploadFiled } from '$lib/server/heldUploads/markHeldUploadFiled';
import { pickedFirmAsked } from './pickedFirmAsked';
import { readAddedText, refusalForFile } from '$lib/data/prospectContext/contextRules';
import type { ArrivedUpload } from '$lib/server/heldUploads/heldUploadRecord';

/**
 * Keeps a file from the chat's upload box on the firm, where it lies, with what it shows or its name when nobody
 * said; the connector's side of dropping a file in the Add anything box. Answers the refusal, or null once kept.
 */
export async function fileHeldUploadOnFirm(supabase: SupabaseClient, companyNumberAsked: string, upload: ArrivedUpload, whatItShows: string): Promise<string | null> {
	const file = { filename: upload.filename, mimeType: upload.mimeType, byteCount: upload.byteCount };
	const refusal = refusalForFile(file);
	if (refusal !== null) return refusal;
	const firm = await pickedFirmAsked(supabase, companyNumberAsked);
	if (typeof firm === 'string') return firm;
	const described = readAddedText(whatItShows.trim() === '' ? upload.filename : whatItShows);
	if (typeof described === 'string') return described;
	const row = { id: upload.id, companyNumber: firm.companyNumber, file, storagePath: upload.storagePath, body: described.body, addedBy: upload.heldFor };
	await insertContextFile(supabase, row);
	await markHeldUploadFiled(supabase, upload.id);
	return null;
}

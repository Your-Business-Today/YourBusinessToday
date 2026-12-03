import type { SupabaseClient } from '@supabase/supabase-js';
import { attachmentsBucket } from '$lib/server/projects/attachmentStorage';
import { isUuid } from '$lib/data/isUuid';
import { insertContextFile, insertContextText } from './contextWriter';
import { pickedFirmAsked } from './pickedFirmAsked';
import { readAddedText, refusalForFile, type AddedText, type ContextFileGiven } from '$lib/data/prospectContext/contextRules';
import { safeStorageFilename } from '$lib/server/storage/safeStorageFilename';
import { signUploadLink } from '$lib/server/storage/signUploadLink';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

const contextFolder = 'prospect-context';
const notAGrantedUpload = 'That upload was not started here, so nothing was kept. Add the file again.';

/** Where a file added to a firm lies, worked out the same way when its link is signed and when it is recorded. */
export function contextFilePath(companyNumber: string, contextId: string, filename: string): string {
	return `${contextFolder}/${companyNumber}/${contextId}/${safeStorageFilename(filename)}`;
}

/** Keeps a link or a note on the firm at once; answers what was kept, or the refusal. */
export async function addFirmText(supabase: SupabaseClient, companyNumberAsked: string, text: string, addedBy: string): Promise<AddedText | string> {
	const added = readAddedText(text);
	if (typeof added === 'string') return added;
	const firm = await pickedFirmAsked(supabase, companyNumberAsked);
	if (typeof firm === 'string') return firm;
	await insertContextText(supabase, firm.companyNumber, added, addedBy);
	return added;
}

/** A link the browser sends one file to, under the id the file is then recorded with. */
export type ContextUploadGrant = { contextId: string; uploadUrl: string };

/** Checks the file against the column limits, then signs a link to send it to; the staff check is the caller's. */
export async function grantFirmFile(supabase: SupabaseClient, companyNumberAsked: string, file: ContextFileGiven): Promise<ContextUploadGrant | string> {
	const refusal = refusalForFile(file);
	if (refusal !== null) return refusal;
	const firm = await pickedFirmAsked(supabase, companyNumberAsked);
	if (typeof firm === 'string') return firm;
	const contextId = crypto.randomUUID();
	const uploadUrl = await signUploadLink(supabaseServiceClient(), attachmentsBucket, contextFilePath(firm.companyNumber, contextId, file.filename));
	return { contextId, uploadUrl };
}

/** What the browser says it sent, with what it shows typed beside it, if anything. */
export type SentFile = { contextId: string; file: ContextFileGiven; whatItShows: string };

/** Records a file the browser has sent to its signed link; answers the refusal, or null once it is kept. */
export async function recordFirmFile(supabase: SupabaseClient, companyNumberAsked: string, sent: SentFile, addedBy: string): Promise<string | null> {
	const refusal = refusalForFile(sent.file);
	if (refusal !== null) return refusal;
	const firm = await pickedFirmAsked(supabase, companyNumberAsked);
	if (typeof firm === 'string') return firm;
	const { contextId, file, whatItShows } = sent;
	if (!isUuid(contextId)) return notAGrantedUpload;
	const described = readAddedText(whatItShows.trim() === '' ? file.filename : whatItShows);
	if (typeof described === 'string') return described;
	const { companyNumber } = firm;
	const storagePath = contextFilePath(companyNumber, contextId, file.filename);
	await insertContextFile(supabase, { id: contextId, companyNumber, file, storagePath, body: described.body, addedBy });
	return null;
}

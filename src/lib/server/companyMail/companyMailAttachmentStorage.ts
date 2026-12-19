import type { SupabaseClient } from '@supabase/supabase-js';
import { safeStorageFilename } from '$lib/server/storage/safeStorageFilename';
import type { ReceivedFile } from '$lib/server/receivedReplies/resendReceiving';

/** The private bucket the files a company's mail carried are kept in (migration 0508). */
export const companyMailAttachmentsBucket = 'company-mail-attachments';

/** Where an email's attachments are kept, one row for each file at its place in the email. */
export const companyMailAttachmentsTable = 'received_company_email_attachments';

/** Which company's email a file was kept for. */
export type KeptEmail = { emailId: string; organisationId: string };

/** Where a file is kept: under its company and its email, at its place, so a webhook sent again writes the same path. */
export function attachmentStoragePath(kept: KeptEmail, position: number, filename: string): string {
	return [kept.organisationId, kept.emailId, `${position}-${safeStorageFilename(filename)}`].join('/');
}

async function keepFile(serviceSupabase: SupabaseClient, kept: KeptEmail, file: ReceivedFile, position: number): Promise<void> {
	const { filename, contentType, bytes } = file;
	const storagePath = attachmentStoragePath(kept, position, filename);
	const { storage } = serviceSupabase;
	const bucket = storage.from(companyMailAttachmentsBucket);
	const stored = await bucket.upload(storagePath, bytes, { contentType, upsert: true });
	if (stored.error) throw stored.error;
	const row = {
		email_id: kept.emailId,
		organisation_id: kept.organisationId,
		position,
		filename,
		content_type: contentType,
		byte_count: bytes.length,
		storage_path: storagePath
	};
	const { error } = await serviceSupabase.from(companyMailAttachmentsTable).upsert(row, { onConflict: 'email_id,position', ignoreDuplicates: true });
	if (error) throw error;
}

/** Keeps every file the email carried for the company, each written once however often the webhook is sent again. */
export async function keepCompanyMailAttachments(serviceSupabase: SupabaseClient, kept: KeptEmail, files: ReceivedFile[]): Promise<void> {
	for (const [index, file] of files.entries()) await keepFile(serviceSupabase, kept, file, index + 1);
}

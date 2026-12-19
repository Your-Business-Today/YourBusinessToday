import type { SupabaseClient } from '@supabase/supabase-js';
import { signFetchLink } from '$lib/server/storage/signFetchLink';
import { companyMailAttachmentsBucket, companyMailAttachmentsTable } from './companyMailAttachmentStorage';
import type { CompanyEmailAttachment } from '$lib/data/companyMail/companyInbox';

const attachmentColumns = 'id, filename, content_type, byte_count, storage_path';

export type AttachmentRow = { id: string; filename: string; content_type: string; byte_count: number; storage_path: string };

export function attachmentOf(row: AttachmentRow): CompanyEmailAttachment {
	const { id, filename, content_type: contentType, byte_count: byteCount, storage_path: storagePath } = row;
	return { id, filename, contentType, byteCount, storagePath };
}

/** A file one of the company's emails carried, read as the reader may, or null when they reach none of that id. */
export async function findCompanyEmailAttachment(supabase: SupabaseClient, organisationId: string, attachmentId: string): Promise<CompanyEmailAttachment | null> {
	const one = supabase.from(companyMailAttachmentsTable).select(attachmentColumns).eq('organisation_id', organisationId);
	const { data, error } = await one.eq('id', attachmentId).maybeSingle();
	if (error) throw error;
	return data === null ? null : attachmentOf(data as AttachmentRow);
}

/**
 * A ten-minute signed link that downloads the file under its own name. The bucket has no policy, so it is signed
 * through the service role once the reader has been let in.
 */
export async function signCompanyEmailAttachmentLink(serviceSupabase: SupabaseClient, attachment: CompanyEmailAttachment): Promise<string> {
	return signFetchLink(serviceSupabase, companyMailAttachmentsBucket, attachment);
}

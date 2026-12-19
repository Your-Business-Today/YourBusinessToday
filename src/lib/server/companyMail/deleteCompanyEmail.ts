import type { SupabaseClient } from '@supabase/supabase-js';
import { findCompanyEmail } from './companyInboxRecord';
import { receivedCompanyEmailsTable } from './receivedCompanyEmailRecord';
import { companyMailAttachmentsBucket } from './companyMailAttachmentStorage';

/** Who deletes which company's email: the reader's own client, which the rows let in, and the service role for the files. */
export type EmailDeletion = { supabase: SupabaseClient; serviceSupabase: SupabaseClient; organisationId: string; emailId: string };

/**
 * Deletes one of the company's emails and the files it carried, the one command the email's page and
 * delete_company_email both run; answers the subject of the email deleted, or null when the reader reaches none of
 * that id. A company's mail goes only when its people delete it: nothing deletes it by itself.
 */
export async function deleteCompanyEmail(deletion: EmailDeletion): Promise<string | null> {
	const { supabase, serviceSupabase, organisationId, emailId } = deletion;
	const email = await findCompanyEmail(supabase, organisationId, emailId);
	if (email === null) return null;
	const { error } = await supabase.from(receivedCompanyEmailsTable).delete().eq('id', email.id).eq('organisation_id', organisationId);
	if (error) throw error;
	const storagePaths = email.attachments.map((attachment) => attachment.storagePath);
	if (storagePaths.length > 0) await removeFiles(serviceSupabase, storagePaths);
	return email.subject;
}

async function removeFiles(serviceSupabase: SupabaseClient, storagePaths: string[]): Promise<void> {
	const { error } = await serviceSupabase.storage.from(companyMailAttachmentsBucket).remove(storagePaths);
	if (error) throw error;
}

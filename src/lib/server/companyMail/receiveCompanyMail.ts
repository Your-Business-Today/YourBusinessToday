import type { SupabaseClient } from '@supabase/supabase-js';
import { companyMailReceipt } from '$lib/data/companyMail/companyMailReceived';
import { findHandleOrganisationId } from '$lib/server/mailHandles/mailHandleRecord';
import { readReceivedFiles, readReceivedReply, type ReceivedFile } from '$lib/server/receivedReplies/resendReceiving';
import { keepCompanyEmail } from './receivedCompanyEmailRecord';
import { keepCompanyMailAttachments } from './companyMailAttachmentStorage';
import type { ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

/** The email as read from Resend, with its files fetched once, the first time a company is found to keep them. */
type ArrivingEmail = { email: ReceivedReply; files: () => Promise<ReceivedFile[]> };

function arrivingEmail(email: ReceivedReply, receivingKey: string): ArrivingEmail {
	let fetched: Promise<ReceivedFile[]> | null = null;
	const files = () => (fetched ??= readReceivedFiles(email.resendEmailId, receivingKey));
	return { email, files };
}

async function keepForHandle(supabase: SupabaseClient, arriving: ArrivingEmail, handle: string): Promise<string> {
	const organisationId = await findHandleOrganisationId(supabase, handle);
	const emailId = await keepCompanyEmail(supabase, arriving.email, handle, organisationId);
	if (organisationId === null) return companyMailReceipt(handle, organisationId);
	const files = await arriving.files();
	await keepCompanyMailAttachments(supabase, { emailId, organisationId }, files);
	return companyMailReceipt(handle, organisationId);
}

/**
 * Reads an email sent to company addresses from Resend and keeps it once for each handle: for the company holding
 * it, with the files it carried, or held for staff when nobody does, so nothing bounces. Arriving mail is kept,
 * never acted on.
 */
export async function receiveCompanyMail(supabase: SupabaseClient, emailId: string, handles: string[], receivingKey: string): Promise<string[]> {
	const arriving = arrivingEmail(await readReceivedReply(emailId, receivingKey), receivingKey);
	const receipts: string[] = [];
	for (const handle of handles) receipts.push(await keepForHandle(supabase, arriving, handle));
	return receipts;
}

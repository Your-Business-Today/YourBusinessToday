import type { SupabaseClient } from '@supabase/supabase-js';
import { companyMailReceipt } from '$lib/data/companyMail/companyMailReceived';
import { findHandleOrganisationId } from '$lib/server/mailHandles/mailHandleRecord';
import { readReceivedReply } from '$lib/server/receivedReplies/resendReceiving';
import { keepCompanyEmail } from './receivedCompanyEmailRecord';
import type { ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

async function keepForHandle(supabase: SupabaseClient, email: ReceivedReply, handle: string): Promise<string> {
	const organisationId = await findHandleOrganisationId(supabase, handle);
	await keepCompanyEmail(supabase, email, handle, organisationId);
	return companyMailReceipt(handle, organisationId);
}

/**
 * Reads an email sent to company addresses from Resend and keeps it once for each handle: for the company holding
 * it, or held for staff when nobody does, so nothing bounces. Arriving mail is kept, never acted on.
 */
export async function receiveCompanyMail(supabase: SupabaseClient, emailId: string, handles: string[], receivingKey: string): Promise<string[]> {
	const email = await readReceivedReply(emailId, receivingKey);
	const receipts: string[] = [];
	for (const handle of handles) receipts.push(await keepForHandle(supabase, email, handle));
	return receipts;
}

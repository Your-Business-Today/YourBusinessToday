import type { SupabaseClient } from '@supabase/supabase-js';
import { companyMailHeldReasons } from '$lib/data/companyMail/companyMailReceived';
import { emailWords } from '$lib/data/companyMail/htmlAsText';
import type { ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

/** Where the mail the site receives at a company address is kept, one row for each handle an email was sent to. */
export const receivedCompanyEmailsTable = 'received_company_emails';

async function findKeptEmailId(supabase: SupabaseClient, resendEmailId: string, handle: string): Promise<string> {
	const kept = supabase.from(receivedCompanyEmailsTable).select('id').eq('resend_email_id', resendEmailId);
	const { data, error } = await kept.eq('handle', handle).single();
	if (error) throw error;
	return (data as { id: string }).id;
}

/**
 * Keeps the email once for the handle, for the company holding it or held for staff, however often the webhook is
 * sent again, and answers the id it is kept under. An email sent as HTML alone is kept with its words read as text.
 */
export async function keepCompanyEmail(supabase: SupabaseClient, email: ReceivedReply, handle: string, organisationId: string | null): Promise<string> {
	const row = {
		resend_email_id: email.resendEmailId,
		handle,
		organisation_id: organisationId,
		held_because: organisationId === null ? companyMailHeldReasons.noHandle : null,
		from_email: email.fromEmail,
		to_emails: email.toEmails,
		subject: email.subject,
		text_body: emailWords(email.textBody, email.htmlBody)
	};
	const { error } = await supabase.from(receivedCompanyEmailsTable).upsert(row, { onConflict: 'resend_email_id,handle', ignoreDuplicates: true });
	if (error) throw error;
	return findKeptEmailId(supabase, email.resendEmailId, handle);
}

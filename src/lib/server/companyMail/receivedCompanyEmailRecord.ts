import type { SupabaseClient } from '@supabase/supabase-js';
import { companyMailHeldReasons } from '$lib/data/companyMail/companyMailReceived';
import type { ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

/** Where the mail the site receives at a company address is kept, one row for each handle an email was sent to. */
export const receivedCompanyEmailsTable = 'received_company_emails';

/** Keeps the email once for the handle, for the company holding it or held for staff, however often the webhook is sent again. */
export async function keepCompanyEmail(supabase: SupabaseClient, email: ReceivedReply, handle: string, organisationId: string | null): Promise<void> {
	const row = {
		resend_email_id: email.resendEmailId,
		handle,
		organisation_id: organisationId,
		held_because: organisationId === null ? companyMailHeldReasons.noHandle : null,
		from_email: email.fromEmail,
		to_emails: email.toEmails,
		subject: email.subject,
		text_body: email.textBody
	};
	const { error } = await supabase.from(receivedCompanyEmailsTable).upsert(row, { onConflict: 'resend_email_id,handle', ignoreDuplicates: true });
	if (error) throw error;
}

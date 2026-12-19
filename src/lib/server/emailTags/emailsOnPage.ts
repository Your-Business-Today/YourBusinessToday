import type { SupabaseClient } from '@supabase/supabase-js';
import { readEmailsOnRecord } from './readEmailsOnRecord';
import { readTaggableEmails } from './readTaggableEmails';
import type { EmailOnRecord, EmailTagTarget, TaggableEmail } from '$lib/data/emailTags/emailTagRules';

/** What a page's Emails section shows: the emails on the thing, and the organisation's filed emails not on it yet, to tag. */
export type EmailsOnPage = { emails: EmailOnRecord[]; tagging: { target: EmailTagTarget; taggableEmails: TaggableEmail[] } };

/** The Emails section of an organisation's document, Brain page, customer or supplier page. */
export async function readEmailsOnPage(supabase: SupabaseClient, organisationId: string, target: EmailTagTarget): Promise<EmailsOnPage> {
	const [emails, filedEmails] = await Promise.all([readEmailsOnRecord(supabase, target), readTaggableEmails(supabase, organisationId)]);
	const idsOnPage = new Set(emails.map((email) => email.id));
	const taggableEmails = filedEmails.filter((email) => !idsOnPage.has(email.id));
	return { emails, tagging: { target, taggableEmails } };
}

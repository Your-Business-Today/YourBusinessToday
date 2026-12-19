import type { SupabaseClient } from '@supabase/supabase-js';
import { formatBritishDate } from '$lib/data/britishDate';
import { mostTaggableEmails, type TaggableEmail } from '$lib/data/emailTags/emailTagRules';

type FiledEmailRow = { id: string; from_address: string; subject: string; sent_at: string };

const noSubject = '(no subject)';

/** The organisation's latest filed emails, each named by when it was sent, who sent it and its subject, for a person to pick one to tag. */
export async function readTaggableEmails(supabase: SupabaseClient, organisationId: string): Promise<TaggableEmail[]> {
	const { data, error } = await supabase
		.from('filed_emails')
		.select('id, from_address, subject, sent_at')
		.eq('organisation_id', organisationId)
		.order('sent_at', { ascending: false })
		.limit(mostTaggableEmails);
	if (error) throw error;
	return (data as FiledEmailRow[]).map(taggableEmailOf);
}

function taggableEmailOf(row: FiledEmailRow): TaggableEmail {
	const subject = row.subject === '' ? noSubject : row.subject;
	return { id: row.id, label: `${formatBritishDate(row.sent_at)}, ${row.from_address}: ${subject}` };
}

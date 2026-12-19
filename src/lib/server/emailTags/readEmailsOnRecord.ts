import type { SupabaseClient } from '@supabase/supabase-js';
import { emailTagHomes } from './emailTagHomes';
import { filedEmailColumns, getEmailsForBooksRecord, parseFiledEmail } from '$lib/server/filedEmails/getFiledEmails';
import { emailTagKinds, type EmailOnRecord, type EmailTagKind, type EmailTagTarget } from '$lib/data/emailTags/emailTagRules';
import type { FiledEmail, FilingTargetKind } from '$lib/data/filedEmailRules';

/** The kinds of tagged thing an email can also be filed against, and what a filing against each is. */
const filingKinds: Partial<Record<EmailTagKind, FilingTargetKind>> = {
	[emailTagKinds.customer]: 'customer',
	[emailTagKinds.supplier]: 'supplier',
	[emailTagKinds.lead]: 'client'
};

type TagRow = { id: string; is_attachment: boolean; filed_emails: Record<string, unknown> };

/** Every email on a document, a record or a Brain page, the latest sent first: those filed against it and those tagged to it. */
export async function readEmailsOnRecord(supabase: SupabaseClient, target: EmailTagTarget): Promise<EmailOnRecord[]> {
	const [filedEmails, taggedEmails] = await Promise.all([readEmailsFiledAgainst(supabase, target), readEmailsTaggedTo(supabase, target)]);
	const filedHere = filedEmails.map((email) => ({ ...email, tagId: null, isAttachment: false }));
	return [...filedHere, ...taggedEmails].sort((earlier, later) => later.sentAt.localeCompare(earlier.sentAt));
}

async function readEmailsFiledAgainst(supabase: SupabaseClient, target: EmailTagTarget): Promise<FiledEmail[]> {
	const filingKind = filingKinds[target.kind];
	if (filingKind === undefined) return [];
	return getEmailsForBooksRecord(supabase, { kind: filingKind, id: target.id });
}

async function readEmailsTaggedTo(supabase: SupabaseClient, target: EmailTagTarget): Promise<EmailOnRecord[]> {
	const { tagColumn } = emailTagHomes[target.kind];
	const { data, error } = await supabase
		.from('filed_email_tags')
		.select(`id, is_attachment, filed_emails (${filedEmailColumns})`)
		.eq(tagColumn, target.id);
	if (error) throw error;
	return (data as unknown as TagRow[]).map(parseTaggedEmail);
}

function parseTaggedEmail(row: TagRow): EmailOnRecord {
	return { ...parseFiledEmail(row.filed_emails), tagId: row.id, isAttachment: row.is_attachment };
}

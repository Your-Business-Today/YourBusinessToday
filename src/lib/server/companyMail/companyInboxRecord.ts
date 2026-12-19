import type { SupabaseClient } from '@supabase/supabase-js';
import { inboxPageSize, type CompanyEmail, type CompanyInboxEmail } from '$lib/data/companyMail/companyInbox';
import { mailAddressOf } from '$lib/data/mailHandles/mailHandleRules';
import { receivedCompanyEmailsTable } from './receivedCompanyEmailRecord';
import { attachmentOf, type AttachmentRow } from './companyEmailAttachmentRecord';

const listedColumns = 'id, handle, from_email, subject, received_at, received_company_email_attachments(id)';
const fullColumns =
	'id, handle, from_email, subject, received_at, to_emails, text_body, received_company_email_attachments(id, position, filename, content_type, byte_count, storage_path)';

type ListedRow = {
	id: string;
	handle: string;
	from_email: string;
	subject: string;
	received_at: string;
	received_company_email_attachments: { id: string }[];
};
type FullRow = Omit<ListedRow, 'received_company_email_attachments'> & {
	to_emails: string[];
	text_body: string;
	received_company_email_attachments: (AttachmentRow & { position: number })[];
};

function inboxEmailOf(row: Omit<ListedRow, 'received_company_email_attachments'>, attachmentCount: number): CompanyInboxEmail {
	const { id, handle, from_email: fromEmail, subject, received_at: receivedAt } = row;
	return { id, address: mailAddressOf(handle), fromEmail, subject, receivedAt, attachmentCount };
}

function listedEmailOf(row: ListedRow): CompanyInboxEmail {
	const { received_company_email_attachments: attachments } = row;
	return inboxEmailOf(row, attachments.length);
}

function companyEmailOf(row: FullRow): CompanyEmail {
	const placed = [...row.received_company_email_attachments].sort((first, second) => first.position - second.position);
	const attachments = placed.map(attachmentOf);
	return { ...inboxEmailOf(row, attachments.length), toEmails: row.to_emails, textBody: row.text_body, attachments };
}

/** The company's mail, newest first, a page at a time: what arrived before the moment given, or the latest. */
export async function findCompanyInbox(supabase: SupabaseClient, organisationId: string, receivedBefore: string | null): Promise<CompanyInboxEmail[]> {
	let query = supabase.from(receivedCompanyEmailsTable).select(listedColumns).eq('organisation_id', organisationId);
	if (receivedBefore !== null) query = query.lt('received_at', receivedBefore);
	const { data, error } = await query.order('received_at', { ascending: false }).limit(inboxPageSize);
	if (error) throw error;
	const rows = data as unknown as ListedRow[];
	return rows.map(listedEmailOf);
}

/** One of the company's emails in full, or null when it keeps none of that id. */
export async function findCompanyEmail(supabase: SupabaseClient, organisationId: string, emailId: string): Promise<CompanyEmail | null> {
	const one = supabase.from(receivedCompanyEmailsTable).select(fullColumns).eq('organisation_id', organisationId);
	const { data, error } = await one.eq('id', emailId).maybeSingle();
	if (error) throw error;
	return data === null ? null : companyEmailOf(data as unknown as FullRow);
}

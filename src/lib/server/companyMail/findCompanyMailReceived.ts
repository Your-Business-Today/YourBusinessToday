import type { SupabaseClient } from '@supabase/supabase-js';
import { mailAddressOf } from '$lib/data/mailHandles/mailHandleRules';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { receivedCompanyEmailsTable } from './receivedCompanyEmailRecord';
import type { CompanyMailReceived } from '$lib/data/companyMail/companyMailReceived';

const mostShown = 100;
const receivedColumns = 'id, handle, received_at, from_email, subject, organisation_id, organisations(name)';

type ReceivedRow = {
	id: string;
	handle: string;
	received_at: string;
	from_email: string;
	subject: string;
	organisation_id: string | null;
	organisations: { name: string } | null;
};

function receivedOf(row: ReceivedRow): CompanyMailReceived {
	const isHeld = row.organisation_id === null;
	const company = row.organisations;
	return {
		id: row.id,
		address: mailAddressOf(row.handle),
		receivedAt: row.received_at,
		organisationName: company?.name ?? null,
		fromEmail: isHeld ? row.from_email : null,
		subject: isHeld ? row.subject : null
	};
}

/**
 * The latest mail received at company addresses, newest first, for staff on the Company mail page and
 * list_company_mail_received alike: held mail in full, so staff can see who wrote to which address, and a
 * company's own mail by its address and day alone, since its words are the company's.
 */
export async function findCompanyMailReceived(supabase: SupabaseClient): Promise<CompanyMailReceived[]> {
	const latest = supabase.from(receivedCompanyEmailsTable).select(receivedColumns).order('received_at', { ascending: false });
	const { data, error } = await latest.limit(mostShown);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as unknown as ReceivedRow[]).map(receivedOf);
}

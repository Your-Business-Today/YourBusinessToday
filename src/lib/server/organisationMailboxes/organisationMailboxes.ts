import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { OrganisationMailbox } from '$lib/data/organisationMailboxRules';

const mailboxesTable = 'organisation_mailboxes';
const mailboxColumns = 'id, organisation_id, mailbox, named_at';
const uniqueViolation = '23505';

type MailboxRow = { id: string; organisation_id: string; mailbox: string; named_at: string };

/** The mailboxes an organisation has named for triage, in address order. */
export async function listOrganisationMailboxes(supabase: SupabaseClient, organisationId: string): Promise<OrganisationMailbox[]> {
	const { data, error } = await supabase.from(mailboxesTable).select(mailboxColumns).eq('organisation_id', organisationId).order('mailbox');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as MailboxRow[]).map(toMailbox);
}

/** The organisation that named the mailbox, as far as the caller can see; null when none they reach has. */
export async function findMailboxOrganisationId(supabase: SupabaseClient, mailbox: string): Promise<string | null> {
	const { data, error } = await supabase.from(mailboxesTable).select('organisation_id').eq('mailbox', mailbox).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	return (data as { organisation_id: string } | null)?.organisation_id ?? null;
}

/** Names a checked mailbox for the organisation; null when another organisation has named it already. Naming it again keeps the first. */
export async function nameOrganisationMailbox(
	supabase: SupabaseClient,
	organisationId: string,
	mailbox: string,
	namedByAccountId: string
): Promise<OrganisationMailbox | null> {
	const row = { organisation_id: organisationId, mailbox, named_by_account_id: namedByAccountId };
	const { data, error } = await supabase.from(mailboxesTable).insert(row).select(mailboxColumns).single();
	if (error?.code === uniqueViolation) return findNamedAlready(supabase, organisationId, mailbox);
	if (error) throw error;
	return toMailbox(data as MailboxRow);
}

async function findNamedAlready(supabase: SupabaseClient, organisationId: string, mailbox: string): Promise<OrganisationMailbox | null> {
	const named = await listOrganisationMailboxes(supabase, organisationId);
	return named.find((held) => held.mailbox === mailbox) ?? null;
}

function toMailbox(row: MailboxRow): OrganisationMailbox {
	return { id: row.id, organisationId: row.organisation_id, mailbox: row.mailbox, namedAt: row.named_at };
}

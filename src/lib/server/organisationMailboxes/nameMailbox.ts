import type { SupabaseClient } from '@supabase/supabase-js';
import { organisationMailboxRefusals, type OrganisationMailbox } from '$lib/data/organisationMailboxRules';
import { nameOrganisationMailbox } from './organisationMailboxes';
import { readMailboxGiven } from './validateMailboxNaming';

/** Names a mailbox for the organisation's triage, the one command the Mailboxes page and the connector both run. */
export async function nameMailbox(
	supabase: SupabaseClient,
	organisationId: string,
	mailboxGiven: unknown,
	namedByAccountId: string
): Promise<OrganisationMailbox | { refusal: string }> {
	const mailbox = readMailboxGiven(mailboxGiven);
	if (mailbox === null) return { refusal: organisationMailboxRefusals.mailbox };
	const named = await nameOrganisationMailbox(supabase, organisationId, mailbox, namedByAccountId);
	if (named === null) return { refusal: organisationMailboxRefusals.takenElsewhere };
	return named;
}

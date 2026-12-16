import { organisationMailboxRefusals } from '$lib/data/organisationMailboxRules';
import { reachableOrganisation } from '$lib/server/mcp/organisationAccess';
import { findMailboxOrganisationId } from './organisationMailboxes';
import type { McpCaller } from '$lib/server/mcp/resolveMcpCaller';
import type { Organisation } from '$lib/server/organisations/organisationRecord';

/** Whose mailbox is being triaged: the organisation that named it, or none for staff working a mailbox no organisation has named yet. */
export type MailboxKeeper = { organisation: Organisation | null; organisationId: string | null };

/** The organisation the caller triages the mailbox for, or the refusal when it is not one they may triage. */
export async function mailboxKeeperFor(caller: McpCaller, mailbox: string): Promise<MailboxKeeper | string> {
	const organisationId = await findMailboxOrganisationId(caller.supabase, mailbox);
	if (organisationId === null) return caller.isStaff ? { organisation: null, organisationId: null } : organisationMailboxRefusals.notNamed;
	const organisation = await reachableOrganisation(caller, organisationId);
	if (organisation === null) return organisationMailboxRefusals.notNamed;
	return { organisation, organisationId: organisation.id };
}

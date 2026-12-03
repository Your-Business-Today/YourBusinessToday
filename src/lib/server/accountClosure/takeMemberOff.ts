import type { SupabaseClient } from '@supabase/supabase-js';
import { removeOrganisationMember } from '$lib/server/organisations/removeOrganisationMember';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { OrganisationMember } from '$lib/server/organisations/organisationMemberRecord';
import { confirmAccountClosed, type ClosedAccount } from './confirmAccountClosed';

/** Takes one person off the organisation, then confirms to its other managers the day their access ended. Answers what happened. */
export async function takeMemberOff(supabase: SupabaseClient, closure: ClosedAccount): Promise<string> {
	const { organisation, closed } = closure;
	await removeOrganisationMember(supabase, organisation.id, closed.id);
	const confirmation = await confirmAccountClosed(supabaseServiceClient(), closure);
	return `${closed.name} is no longer on ${organisation.name}. ${confirmation}`;
}

/** The member a door names, by account id, among the people on the organisation before they were taken off. */
export function memberNamed(membersBefore: OrganisationMember[], accountId: string): OrganisationMember | null {
	return membersBefore.find((member) => member.id === accountId) ?? null;
}

import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { isAccountOnOrganisation } from '$lib/server/organisations/isAccountOnOrganisation';
import { getDirectorsOfOrganisation } from '$lib/server/boardroom/getDirectorsOfOrganisation';
import { isPortalContactOf } from '$lib/server/portal/isPortalContactOf';
import { sittingSeatOf } from '$lib/data/boardroomDirector';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * The one rule for who may hold a company's to-do: someone who reaches that organisation as one of its
 * people, as one of its sitting Boardroom directors, or as a portal contact of its client. Read with the
 * service key, since a director or a contact may not read the organisation's people, nor its people the
 * client's contacts.
 */
export async function canHoldCompanyTodo(accountId: string, organisationId: string): Promise<boolean> {
	const service = supabaseServiceClient();
	if (await isAccountOnOrganisation(service, accountId, organisationId)) return true;
	if (await isSittingDirectorOf(service, accountId, organisationId)) return true;
	return isPortalContactOf(service, accountId, organisationId);
}

/** The company a to-do raised for an organisation carries: that organisation when its owner may hold it, else none. */
export async function companyHeldBy(ownerAccountId: string, organisationId: string): Promise<string | null> {
	const isHeld = await canHoldCompanyTodo(ownerAccountId, organisationId);
	if (!isHeld) return null;
	return organisationId;
}

async function isSittingDirectorOf(service: SupabaseClient, accountId: string, organisationId: string): Promise<boolean> {
	const directors = await getDirectorsOfOrganisation(service, organisationId);
	return sittingSeatOf(directors, accountId) !== null;
}

import { yourBusinessTodayOrganisationId } from '$lib/server/organisations/yourBusinessTodayOrganisation';
import { listSelfConnectedBusinesses, type SelfConnectedBusiness } from './selfConnectedBusinesses';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The businesses that connected by themselves, shown on Your Business Today's own Leads register and on no other. */
export async function selfConnectedOnRegister(supabase: SupabaseClient, pickedOrganisationId: string | null): Promise<SelfConnectedBusiness[]> {
	if (pickedOrganisationId === null) return [];
	const registerKeeperId = await yourBusinessTodayOrganisationId(supabase);
	if (pickedOrganisationId !== registerKeeperId) return [];
	return listSelfConnectedBusinesses();
}

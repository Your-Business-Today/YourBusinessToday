import type { SupabaseClient } from '@supabase/supabase-js';
import { directorsUnread, type HeldDirector, type PickedFirmDirectors } from '$lib/data/pickedProspects/pickedFirmDirector';
import { findPersonByOfficerId } from '$lib/server/people/findPerson';
import { getConnectionsOfPerson } from '$lib/server/network/getConnections';
import { getDirectors } from '$lib/server/companiesHouse/getDirectors';
import { isCompaniesHouseConfigured } from '$lib/server/companiesHouse/companiesHouseRequest';
import type { Director } from '$lib/server/companiesHouse/directorRecord';

/** The firm's current directors from Companies House, each with what the People register holds on them, if anything. */
export async function readPickedFirmDirectors(supabase: SupabaseClient, companyNumber: string): Promise<PickedFirmDirectors> {
	if (!isCompaniesHouseConfigured()) return { directors: [], unreadReason: directorsUnread.notConfigured };
	const found = await getDirectors(companyNumber).catch(() => null);
	if (found === null) return { directors: [], unreadReason: directorsUnread.failed };
	const directors = await Promise.all(found.map(async (director) => ({ ...directorShown(director), held: await heldRecordOf(supabase, director) })));
	return { directors, unreadReason: null };
}

function directorShown({ officerId, name, role, appointedOn }: Director) {
	return { officerId, name, role, appointedOn };
}

async function heldRecordOf(supabase: SupabaseClient, director: Director): Promise<HeldDirector | null> {
	const personId = await findPersonByOfficerId(supabase, director.officerId);
	if (personId === null) return null;
	const [headline, connections] = await Promise.all([readHeadline(supabase, personId), getConnectionsOfPerson(supabase, personId)]);
	return { personId, headline, connectionCount: connections.length };
}

async function readHeadline(supabase: SupabaseClient, personId: string): Promise<string | null> {
	const { data, error } = await supabase.from('people').select('headline').eq('id', personId).maybeSingle();
	if (error) throw error;
	return (data?.headline as string | null | undefined) ?? null;
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { getCompaniesForPerson } from '$lib/server/people/getCompaniesForPerson';
import { positionsTable } from './saveProfileFacts';

/** Every organisation a person is known at: the companies they sit on and the places their career names. */
export async function getPlacesOfPerson(supabase: SupabaseClient, personId: string): Promise<string[]> {
	const [companies, positions] = await Promise.all([
		getCompaniesForPerson(supabase, personId),
		supabase.from(positionsTable).select('network_organisations(name)').eq('person_id', personId)
	]);
	if (positions.error) throw positions.error;
	const careerPlaces = (positions.data as unknown as { network_organisations: { name: string } | null }[]).map(placeName);
	return [...new Set([...companies.map((company) => company.name), ...careerPlaces])].filter((name) => name !== '');
}

function placeName({ network_organisations: organisation }: { network_organisations: { name: string } | null }): string {
	return organisation?.name ?? '';
}

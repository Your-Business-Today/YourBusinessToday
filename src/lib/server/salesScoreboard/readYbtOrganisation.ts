import type { SupabaseClient } from '@supabase/supabase-js';
import { companyDetails } from '$lib/data/companyDetails';

/** Your Business Today's own organisation, found by its company number: whose books and board the scoreboard reads; null until it is set up. */
export async function readYbtOrganisationId(supabase: SupabaseClient): Promise<string | null> {
	const { data, error } = await supabase.from('organisations').select('id').eq('company_number', companyDetails.registrationNumber).limit(1).maybeSingle();
	if (error) throw error;
	return (data?.id as string | undefined) ?? null;
}

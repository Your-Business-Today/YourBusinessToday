import type { SupabaseClient } from '@supabase/supabase-js';
import { receivedCompanyEmailsTable } from './receivedCompanyEmailRecord';

/** The company an email kept at its address belongs to, as far as the reader can see; null when they reach none of that id. */
export async function findCompanyEmailOrganisationId(supabase: SupabaseClient, emailId: string): Promise<string | null> {
	const one = supabase.from(receivedCompanyEmailsTable).select('organisation_id').eq('id', emailId);
	const { data, error } = await one.not('organisation_id', 'is', null).maybeSingle();
	if (error) throw error;
	return (data as { organisation_id: string } | null)?.organisation_id ?? null;
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { getStaffDirectory } from '$lib/server/projects/getStaffDirectory';

const networkLeadSource = 'network';
const ourOwnLeadSource = 'staff';

/** A person on the register whose name is the one given, however it is capitalised. */
export type Namesake = { id: string; name: string };

export async function findNamesakes(supabase: SupabaseClient, name: string): Promise<Namesake[]> {
	const { data, error } = await supabase
		.from('people')
		.select('id, name')
		.ilike('name', name.replace(/[\\%_]/g, (character) => `\\${character}`))
		.order('created_at');
	if (error) throw error;
	return data.map((row: Record<string, unknown>) => ({ id: row.id as string, name: row.name as string }));
}

/** Someone met only through a network: on the register with a lead source of their own, never approached by the daily run. */
export async function addNetworkPerson(supabase: SupabaseClient, name: string): Promise<string> {
	return insertPerson(supabase, { name, lead_source: networkLeadSource });
}

/** The staff member's own row on the People register, made the first time a connection starts from them. */
export async function ensureStaffPerson(supabase: SupabaseClient, accountId: string): Promise<string> {
	const { data, error } = await supabase.from('people').select('id').eq('staff_profile_id', accountId).maybeSingle();
	if (error) throw error;
	if (data !== null) return data.id as string;
	const staff = await getStaffDirectory(supabase);
	const member = staff.find((candidate) => candidate.id === accountId);
	const name = member?.name ?? 'Your Business Today';
	return insertPerson(supabase, { name, email: member?.email ?? '', lead_source: ourOwnLeadSource, staff_profile_id: accountId });
}

async function insertPerson(supabase: SupabaseClient, row: Record<string, unknown>): Promise<string> {
	const { data, error } = await supabase.from('people').insert(row).select('id').single();
	if (error) throw error;
	return data.id as string;
}

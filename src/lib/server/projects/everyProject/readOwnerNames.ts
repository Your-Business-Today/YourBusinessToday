import type { SupabaseClient } from '@supabase/supabase-js';

type OwnerRow = { id: string; display_name: string | null; email: string | null };

/** Each owner's name by account id: their display name, or their email when they have none. */
export async function readOwnerNames(supabase: SupabaseClient, ownerIds: string[]): Promise<Map<string, string>> {
	const distinctIds = [...new Set(ownerIds)];
	if (distinctIds.length === 0) return new Map();
	const { data, error } = await supabase.from('profiles').select('id, display_name, email').in('id', distinctIds);
	if (error) throw error;
	return new Map((data as OwnerRow[]).map((owner) => [owner.id, nameOf(owner)]));
}

function nameOf(owner: OwnerRow): string {
	const displayName = owner.display_name?.trim() ?? '';
	if (displayName !== '') return displayName;
	return owner.email ?? '';
}

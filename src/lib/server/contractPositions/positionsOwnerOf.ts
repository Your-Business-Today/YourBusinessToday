import { documentOwnerKinds, type DocumentOwner } from '$lib/projectDocuments/documentOwner';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The company whose positions a document is reviewed against: its own organisation, or the organisation its product belongs to; null when a product has none. */
export async function positionsOwnerOf(supabase: SupabaseClient, owner: DocumentOwner): Promise<string | null> {
	if (owner.kind === documentOwnerKinds.organisation) return owner.id;
	const { data, error } = await supabase.from('projects').select('organisation_id').eq('id', owner.id).single();
	if (error !== null) throw error;
	return (data.organisation_id as string | null) ?? null;
}

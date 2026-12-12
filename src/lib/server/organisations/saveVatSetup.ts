import type { SupabaseClient } from '@supabase/supabase-js';
import type { VatSetup } from '$lib/data/vat/vatSetup';

export async function saveVatSetup(supabase: SupabaseClient, organisationId: string, setup: VatSetup): Promise<void> {
	const { isVatRegistered, vatNumber, defaultVatRate } = setup;
	const columns = { is_vat_registered: isVatRegistered, vat_number: vatNumber, default_vat_rate: defaultVatRate };
	const { error } = await supabase.from('organisations').update(columns).eq('id', organisationId);
	if (error) throw error;
}

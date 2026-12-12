import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { notVatRegistered, type VatSetup } from '$lib/data/vat/vatSetup';
import type { VatRate } from '$lib/data/vat/vatRates';

type VatSetupRow = { is_vat_registered: boolean; vat_number: string | null; default_vat_rate: VatRate };

/** How the organisation has set its VAT up; not registered while it has not, or while 0359 has yet to run. */
export async function findVatSetup(supabase: SupabaseClient, organisationId: string): Promise<VatSetup> {
	const { data, error } = await supabase
		.from('organisations')
		.select('is_vat_registered, vat_number, default_vat_rate')
		.eq('id', organisationId)
		.maybeSingle();
	if (isSchemaNotYetMigrated(error)) return notVatRegistered;
	if (error !== null) throw error;
	if (data === null) return notVatRegistered;
	const row = data as VatSetupRow;
	return { isVatRegistered: row.is_vat_registered, vatNumber: row.vat_number ?? '', defaultVatRate: row.default_vat_rate };
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { noSuchPickedFirm } from '$lib/data/pickedProspects/pickedProspectAnswer';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { readFirmCard, type FirmCardReading } from './readFirmCard';
import { readPickedProspect } from '$lib/server/pickedProspects/readPickedProspects';

/** One picked firm's card, by the company number a Claude gave, or why there is none. */
export async function findFirmCard(supabase: SupabaseClient, written: string): Promise<FirmCardReading | string> {
	const companyNumber = normaliseCompanyNumber(written);
	const numberRefusal = validateCompanyNumber(companyNumber);
	if (numberRefusal !== null) return numberRefusal;
	const prospect = await readPickedProspect(supabase, companyNumber);
	if (prospect === null) return noSuchPickedFirm;
	return readFirmCard(supabase, prospect);
}

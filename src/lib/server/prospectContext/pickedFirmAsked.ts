import type { SupabaseClient } from '@supabase/supabase-js';
import { getPickedProspect } from '$lib/server/pickedProspects/pickedProspectWriter';
import { noSuchPickedFirm } from '$lib/data/pickedProspects/pickedProspectAnswer';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';

/** The company number of the picked firm asked for, as the register writes it; or the refusal when YBT never picked it. */
export async function pickedFirmAsked(supabase: SupabaseClient, companyNumberAsked: string): Promise<{ companyNumber: string } | string> {
	const companyNumber = normaliseCompanyNumber(companyNumberAsked);
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const picked = await getPickedProspect(supabase, companyNumber);
	if (picked === null) return noSuchPickedFirm;
	return { companyNumber };
}

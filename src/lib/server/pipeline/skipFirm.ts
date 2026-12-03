import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { getPickedProspect } from '$lib/server/pickedProspects/pickedProspectWriter';
import { noSuchPickedFirm } from '$lib/data/pickedProspects/pickedProspectAnswer';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { takeOutFirmDrafts } from '$lib/server/approaches/approachWriter';

/** Why a firm is on suppressed_companies when someone skipped it on the Pipeline. */
export const skippedReason = 'Skipped on the Pipeline';

/** What a skip did: the firm it took off the list and how many unsent emails to it went with it. */
export type Skipped = { companyNumber: string; draftsTakenOut: number };

/**
 * Takes a picked firm off the Pipeline for good: it goes on suppressed_companies, which the picking, the research run
 * and every sending skip, and any email to it not yet sent is taken out. Answers what was done, or why nothing was.
 */
export async function skipFirm(supabase: SupabaseClient, companyNumberAsked: string): Promise<Skipped | string> {
	const companyNumber = normaliseCompanyNumber(companyNumberAsked);
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const picked = await getPickedProspect(supabase, companyNumber);
	if (picked === null) return noSuchPickedFirm;
	const suppression = { company_number: companyNumber, reason: skippedReason };
	const { error } = await supabase.from(approachTables.suppressed).upsert(suppression, { onConflict: 'company_number', ignoreDuplicates: true });
	if (error) throw error;
	const draftsTakenOut = await takeOutFirmDrafts(supabase, companyNumber);
	return { companyNumber, draftsTakenOut };
}

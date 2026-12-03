import type { SupabaseClient } from '@supabase/supabase-js';
import { getDraftCompanyNumber, replaceDraftWording } from './approachRedraftWriter';
import { readOpenBatch } from './approachBatchWriter';
import { researchGap } from '$lib/server/prospectResearch/researchGap';
import type { ApproachRedraft } from './validateApproachRedraft';

export const notInOpenBatch = 'That email is not a draft in the open batch any more: it was sent, taken out or its batch reviewed. Nothing was changed.';

/** Replaces a draft's wording, refused until its firm's five findings are kept; answers the refusal, or null once replaced. */
export async function redraftApproach(supabase: SupabaseClient, redraft: ApproachRedraft, redraftedBy: string): Promise<string | null> {
	const companyNumber = await getDraftCompanyNumber(supabase, redraft.approachId);
	if (companyNumber === null) return notInOpenBatch;
	const gap = await researchGap(supabase, companyNumber);
	if (gap !== null) return gap;
	const open = await readOpenBatch(supabase);
	const isReplaced = open !== null && (await replaceDraftWording(supabase, redraft, open.id, redraftedBy));
	return isReplaced ? null : notInOpenBatch;
}

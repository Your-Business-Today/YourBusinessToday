import type { SupabaseClient } from '@supabase/supabase-js';
import { getDraftCompanyNumber, replaceDraftWording } from './approachRedraftWriter';
import { researchGap } from '$lib/server/prospectResearch/researchGap';
import type { ApproachRedraft } from './validateApproachRedraft';

export const notWaitingToGo = 'That email is not waiting to go any more: it was sent, or its firm was skipped. Nothing was changed.';

/** Replaces a draft's wording, refused until its firm's five findings are kept; answers the refusal, or null once replaced. */
export async function redraftApproach(supabase: SupabaseClient, redraft: ApproachRedraft, redraftedBy: string): Promise<string | null> {
	const companyNumber = await getDraftCompanyNumber(supabase, redraft.approachId);
	if (companyNumber === null) return notWaitingToGo;
	const gap = await researchGap(supabase, companyNumber);
	if (gap !== null) return gap;
	const isReplaced = await replaceDraftWording(supabase, redraft, redraftedBy);
	return isReplaced ? null : notWaitingToGo;
}

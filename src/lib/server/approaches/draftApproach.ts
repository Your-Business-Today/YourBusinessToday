import type { SupabaseClient } from '@supabase/supabase-js';
import { getReadyToApproach } from '$lib/server/pickedProspects/pickedProspectWriter';
import { insertApproach } from './approachWriter';
import { openBatchId } from './approachBatchWriter';
import { researchGap } from '$lib/server/prospectResearch/researchGap';
import type { ApproachWording } from './validateApproachDraft';

export const notReadyToApproach =
	'That firm is not waiting for an approach: it is not picked, has no email yet, has been drafted for already, or asked ' +
	'to be left alone. list_picked_prospects with readyToApproach true gives the ones that are. Nothing was drafted.';

/**
 * Adds the approach to the open batch, addressed to the email kept for the firm; nothing is sent. Refused until all
 * five findings are kept, naming the ones missing. Answers the batch it landed in, or the refusal.
 */
export async function draftApproach(supabase: SupabaseClient, wording: ApproachWording, draftedBy: string): Promise<{ batchId: string; toEmail: string } | string> {
	const gap = await researchGap(supabase, wording.companyNumber);
	if (gap !== null) return gap;
	const picked = await getReadyToApproach(supabase, wording.companyNumber);
	if (picked === null) return notReadyToApproach;
	const batchId = await openBatchId(supabase);
	await insertApproach(supabase, batchId, { ...wording, toEmail: picked.email }, draftedBy);
	return { batchId, toEmail: picked.email };
}

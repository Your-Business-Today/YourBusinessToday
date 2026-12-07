import type { SupabaseClient } from '@supabase/supabase-js';
import { getReadyToApproach } from '$lib/server/pickedProspects/pickedProspectWriter';
import { insertApproach } from './approachWriter';
import { openBatchId } from './approachBatchWriter';
import { readFirmsToCover } from '$lib/server/prospectLinks/readLinkGroups';
import { researchGap } from '$lib/server/prospectResearch/researchGap';
import { greetingRefusal } from '$lib/data/approaches/approachGreeting';
import type { ApproachWording } from './validateApproachDraft';

export const notReadyToApproach =
	'That firm is not waiting for an approach: it is not picked, has no email yet, has been drafted for already, is linked ' +
	'with a firm that has an email already (read_pipeline for the firm names it; rewrite that one with ' +
	'redraft_prospect_approach), or asked to be left alone. list_picked_prospects with readyToApproach true gives the ' +
	'ones that are. Nothing was drafted.';

/** Where a draft landed: its batch, the address it is to, and the linked firms it is regarding as well. */
export type DraftedApproach = { batchId: string; toEmail: string; coveredCompanyNumbers: string[] };

/**
 * Adds the approach to the open batch, addressed to the email kept for the firm and regarding every firm it is
 * linked with; nothing is sent. Refused until all five findings are kept, naming the ones missing, and when its greeting
 * names someone the address does not. Answers where it landed, or the refusal.
 */
export async function draftApproach(supabase: SupabaseClient, wording: ApproachWording, draftedBy: string): Promise<DraftedApproach | string> {
	const gap = await researchGap(supabase, wording.companyNumber);
	if (gap !== null) return gap;
	const picked = await getReadyToApproach(supabase, wording.companyNumber);
	if (picked === null) return notReadyToApproach;
	const greetingMisfit = greetingRefusal(wording.body, picked.email);
	if (greetingMisfit !== null) return greetingMisfit;
	const [batchId, coveredCompanyNumbers] = await Promise.all([openBatchId(supabase), readFirmsToCover(supabase, wording.companyNumber)]);
	await insertApproach(supabase, batchId, { ...wording, toEmail: picked.email, coveredCompanyNumbers }, draftedBy);
	return { batchId, toEmail: picked.email, coveredCompanyNumbers };
}

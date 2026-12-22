import type { SupabaseClient } from '@supabase/supabase-js';
import { findFirmCard } from '$lib/server/pipeline/findFirmCard';
import { followUpCountRefusal, type FollowUp } from '$lib/data/followUps/followUp';
import { pipelineStages } from '$lib/data/pipeline/pipelineStages';
import { readSuppressedCompanies } from '$lib/server/register/registerWriter';
import type { ProspectApproach } from '$lib/data/approaches/approach';

export const notAtSent =
	'Only a firm at Sent on the Pipeline is followed up: one whose email has gone, that has not replied, been skipped or asked us to stop. Nothing was written or sent.';

/** A firm that may be followed up: the email it was sent, when, and the follow-ups to it so far. */
export type FollowedUpFirm = { approach: ProspectApproach; firstSentAt: string; followUps: FollowUp[]; regarded: string[] };

/** The firm, when its email has gone unanswered and neither it nor a firm the email was regarding has left the list; or why it may not be followed up. */
export async function findFollowedUpFirm(supabase: SupabaseClient, companyNumber: string): Promise<FollowedUpFirm | string> {
	const card = await findFirmCard(supabase, companyNumber);
	if (typeof card === 'string') return card;
	const { approach, followUps, stage } = card;
	const isAtSent = stage === pipelineStages.sent && approach !== null && approach.sentAt !== null;
	if (!isAtSent) return notAtSent;
	const suppressed = await readSuppressedCompanies(supabase);
	const regarded = [approach.companyNumber, ...approach.coveredCompanyNumbers];
	const hasOneLeft = regarded.some((firm) => suppressed.has(firm));
	if (hasOneLeft) return notAtSent;
	const hadThemAll = followUpCountRefusal(followUps);
	if (hadThemAll !== null) return hadThemAll;
	return { approach, firstSentAt: approach.sentAt as string, followUps, regarded };
}

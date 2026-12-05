import type { SupabaseClient } from '@supabase/supabase-js';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { readLinkedNumbers } from '$lib/server/prospectLinks/readLinkGroups';
import { readSendableDrafts } from './approachWriter';
import { researchGap } from '$lib/server/prospectResearch/researchGap';
import { sendApproaches } from './sendApproaches';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { SendingTally } from '$lib/data/approaches/describeSending';
import type { SendingLimitChoice } from '$lib/data/approaches/sendingWarmUp';

export const nothingReadyForFirm =
	'That firm has no email ready to send: it is still being researched, its email was written before the research or ' +
	'before its linked companies changed and is to be written again, or it has been sent or skipped already. Nothing was sent.';

/** Sends the one email ready for the firm, or for the firms it is linked with, now: its Send on the Pipeline; or answers why nothing went. */
export async function sendFirmApproach(supabase: SupabaseClient, companyNumberAsked: string, actorId: string): Promise<SendingTally | string> {
	const companyNumber = normaliseCompanyNumber(companyNumberAsked);
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const linked = await readLinkedNumbers(supabase, companyNumber);
	const drafts = await draftsFromResearch(supabase, await readSendableDrafts(supabase, [companyNumber, ...linked]));
	if (drafts.length === 0) return nothingReadyForFirm;
	const tally = await sendApproaches(supabase, drafts, actorId);
	return isNothingTried(tally) ? nothingReadyForFirm : tally;
}

async function draftsFromResearch(supabase: SupabaseClient, drafts: ProspectApproach[]): Promise<ProspectApproach[]> {
	const gaps = await Promise.all(drafts.map((draft) => researchGap(supabase, draft.companyNumber)));
	return drafts.filter((_draft, index) => gaps[index] === null);
}

function isNothingTried(tally: SendingTally): boolean {
	return tally.sent + tally.failed + tally.withheld + tally.leftForLater === 0;
}

/**
 * Sends every email that is ready, up to today's limit unless a person chose to go over it: the Pipeline's Send all,
 * and the weekday run when it sends by itself, which always keeps to the limit.
 */
export async function sendAllReady(supabase: SupabaseClient, actorId: string, limitChoice?: SendingLimitChoice): Promise<SendingTally> {
	const drafts = await readSendableDrafts(supabase, null);
	return sendApproaches(supabase, drafts, actorId, limitChoice);
}

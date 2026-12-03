import type { SupabaseClient } from '@supabase/supabase-js';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { readSendableDrafts } from './approachWriter';
import { researchGap } from '$lib/server/prospectResearch/researchGap';
import { sendApproaches } from './sendApproaches';
import type { SendingTally } from '$lib/data/approaches/describeSending';

export const nothingReadyForFirm =
	'That firm has no email ready to send: it is still being researched, its email was written before the research and ' +
	'is to be written again from it, or it has been sent or skipped already. Nothing was sent.';

/** Sends the one email ready for the firm now, its Send on the Pipeline; or answers why nothing went. */
export async function sendFirmApproach(supabase: SupabaseClient, companyNumberAsked: string, actorId: string): Promise<SendingTally | string> {
	const companyNumber = normaliseCompanyNumber(companyNumberAsked);
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const gap = await researchGap(supabase, companyNumber);
	if (gap !== null) return nothingReadyForFirm;
	const drafts = await readSendableDrafts(supabase, companyNumber);
	if (drafts.length === 0) return nothingReadyForFirm;
	return sendApproaches(supabase, drafts, actorId);
}

/** Sends every email that is ready, up to today's cap, the Pipeline's Send all and the weekday run when it sends by itself. */
export async function sendAllReady(supabase: SupabaseClient, actorId: string): Promise<SendingTally> {
	const drafts = await readSendableDrafts(supabase, null);
	return sendApproaches(supabase, drafts, actorId);
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { approachLimits } from '$lib/data/approaches/approachRules';
import { findFollowedUpFirm } from './findFollowedUpFirm';
import { greetingRefusal } from '$lib/data/approaches/approachGreeting';
import { insertFollowUp, rewriteFollowUp } from './followUpWriter';
import { lengthRefusal } from '$lib/server/approaches/validateApproachDraft';
import { redraftStyleRefusal } from '$lib/data/approaches/approachStyle';
import { waitingFollowUp } from '$lib/data/followUps/followUp';

export const followUpGoing = 'The follow-up to this firm is being sent now, so its words can no longer change. Nothing was changed.';

const noSubject = '';

/** Why the words cannot go to the address, or null when they can: the length, the way we write, and whom they greet. */
function validateFollowUpBody(body: string, toEmail: string): string | null {
	return lengthRefusal('body', body, approachLimits.longestBody) ?? redraftStyleRefusal(noSubject, body) ?? greetingRefusal(body, toEmail);
}

/** Keeps the words of the next follow-up to a firm at Sent, in place of any written and not sent; it sends nothing. */
export async function draftFollowUp(supabase: SupabaseClient, companyNumber: string, typedBody: string, draftedBy: string): Promise<string | { said: string }> {
	const firm = await findFollowedUpFirm(supabase, companyNumber);
	if (typeof firm === 'string') return firm;
	const { approach, followUps } = firm;
	const body = typedBody.trim().replaceAll('\r\n', '\n');
	const refusal = validateFollowUpBody(body, approach.toEmail);
	if (refusal !== null) return refusal;
	const waiting = waitingFollowUp(followUps);
	if (waiting === null) await insertFollowUp(supabase, approach.id, body, draftedBy);
	const isKept = waiting === null || (await rewriteFollowUp(supabase, waiting.id, body, draftedBy));
	if (!isKept) return followUpGoing;
	return { said: `Follow-up written to ${approach.toEmail}. Nothing goes until someone presses Send follow-up on its card, or asks their Claude to send it.` };
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { discussionKinds, messageRefusal, type DiscussionKind } from '$lib/data/approachDiscussion/discussionRules';
import { findWaitingEmail, insertMessage, type Speaker } from './discussionWriter';
import { normaliseCompanyNumber, validateCompanyNumber } from '$lib/data/prospectRules';
import { readLinkedNumbers } from '$lib/server/prospectLinks/readLinkGroups';

export const noEmailToDiscuss = 'That firm has no email waiting to go, so there is nothing to discuss: it is not written yet, or it was sent or its firm skipped. Nothing was posted.';

export const messagePosted = 'Posted to the discussion on the email. Nothing was sent.';

/**
 * Posts a message to the discussion on the email waiting to go to the firm, or to the firms it is linked with.
 * Answers the refusal, or null once it is kept.
 */
export async function postApproachMessage(supabase: SupabaseClient, companyNumberAsked: string, body: string, speaker: Speaker, kind: DiscussionKind = discussionKinds.said): Promise<string | null> {
	const refusal = messageRefusal(body);
	if (refusal !== null) return refusal;
	const companyNumber = normaliseCompanyNumber(companyNumberAsked);
	const notANumber = validateCompanyNumber(companyNumber);
	if (notANumber !== null) return notANumber;
	const linked = await readLinkedNumbers(supabase, companyNumber);
	const email = await findWaitingEmail(supabase, [companyNumber, ...linked]);
	if (email === null) return noEmailToDiscuss;
	await insertMessage(supabase, { approachId: email.approachId, kind, body, replaced: null }, speaker);
	return null;
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { findRepliedApproach, replyRefusals } from '$lib/server/preOnboarding/findRepliedApproach';
import { heldReasons, type HeldReason, type ReceivedReply } from '$lib/data/receivedReplies/receivedReply';
import { isAutomaticReply } from '$lib/data/receivedReplies/automaticReply';
import type { ReplyPlacing } from './receivedReplyRecord';

const heldForRefusal: Record<string, HeldReason> = {
	[replyRefusals.noApproach]: heldReasons.noApproach,
	[replyRefusals.severalFirms]: heldReasons.severalFirms
};

/**
 * Where a received reply belongs: held when a machine sent it, else on the approach it answers by the sender's
 * address or domain, as a reply recorded by hand is matched, and held when it answers none or several firms.
 */
export async function placingOf(supabase: SupabaseClient, reply: ReceivedReply): Promise<ReplyPlacing> {
	if (isAutomaticReply(reply.headers, reply.subject)) return { heldBecause: heldReasons.automatic };
	const approach = await findRepliedApproach(supabase, {
		fromEmail: reply.fromEmail,
		companyNumber: null
	});
	if (typeof approach === 'string') return { heldBecause: heldForRefusal[approach] ?? heldReasons.noApproach };
	return { approachId: approach.id, companyNumber: approach.companyNumber };
}

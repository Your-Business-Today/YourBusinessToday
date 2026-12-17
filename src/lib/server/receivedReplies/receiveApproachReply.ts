import type { SupabaseClient } from '@supabase/supabase-js';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { forwardToConsulting } from './forwardToConsulting';
import { keepReceivedReply, markReplyForwarded, markReplyPlaced } from './receivedReplyRecord';
import { placingOf } from './placeReceivedReply';
import { readReceivedAttachments, readReceivedReply } from './resendReceiving';
import type { InboundEmailSettings } from './inboundEmailSettings';
import type { KeptReply, ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

const alreadyPlaced = 'placed before';

/** What became of a received reply: where it was placed, said in a few words for Resend's delivery log. */
export type ReplyReceipt = { placed: string };

async function placeOnce(supabase: SupabaseClient, reply: ReceivedReply, kept: KeptReply): Promise<string> {
	if (kept.isPlaced) return alreadyPlaced;
	const placing = await placingOf(supabase, reply);
	await markReplyPlaced(supabase, kept.id, placing);
	if ('heldBecause' in placing) return `held: ${placing.heldBecause}`;
	return `replied: ${placing.companyNumber}`;
}

async function forwardOnce(supabase: SupabaseClient, reply: ReceivedReply, kept: KeptReply, receivingKey: string): Promise<void> {
	if (kept.isForwarded) return;
	const attachments = await readReceivedAttachments(reply.resendEmailId, receivingKey);
	const delivery = await forwardToConsulting(reply, attachments);
	if (delivery !== emailDeliveries.sent) throw new Error(`The copy of a received reply to consulting was ${delivery}`);
	await markReplyForwarded(supabase, kept.id);
}

/**
 * Reads the received email from Resend, keeps it once, puts it on the approach it answers or holds it, and sends
 * consulting its copy. Each step is done once however often Resend sends the webhook, and a copy that fails to go
 * throws, so Resend sends the webhook again and only the copy is tried again.
 */
export async function receiveApproachReply(supabase: SupabaseClient, emailId: string, settings: InboundEmailSettings): Promise<ReplyReceipt> {
	const reply = await readReceivedReply(emailId, settings.receivingKey);
	const kept = await keepReceivedReply(supabase, reply);
	const placed = await placeOnce(supabase, reply, kept);
	await forwardOnce(supabase, reply, kept, settings.receivingKey);
	return { placed };
}

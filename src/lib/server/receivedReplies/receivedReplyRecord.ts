import type { SupabaseClient } from '@supabase/supabase-js';
import type { HeldReason, KeptReply, ReceivedReply } from '$lib/data/receivedReplies/receivedReply';

import { receivedRepliesTable } from './receivedRepliesTable';

/** Where a reply was placed: on the approach it answers and that approach's firm, or held with the reason. */
export type ReplyPlacing = { approachId: string; companyNumber: string } | { heldBecause: HeldReason };

/** Keeps the reply once for its Resend id, however often the webhook is sent again, and says where it has got to. */
export async function keepReceivedReply(supabase: SupabaseClient, reply: ReceivedReply): Promise<KeptReply> {
	const row = {
		resend_email_id: reply.resendEmailId,
		from_email: reply.fromEmail,
		to_emails: reply.toEmails,
		subject: reply.subject,
		text_body: reply.textBody
	};
	const { error } = await supabase.from(receivedRepliesTable).upsert(row, { onConflict: 'resend_email_id', ignoreDuplicates: true });
	if (error) throw error;
	const kept = await supabase.from(receivedRepliesTable).select('id, forwarded_at, placed_at').eq('resend_email_id', reply.resendEmailId).single();
	if (kept.error) throw kept.error;
	const { id, forwarded_at: forwardedAt, placed_at: placedAt } = kept.data;
	return { id: id as string, isForwarded: forwardedAt !== null, isPlaced: placedAt !== null };
}

export async function markReplyForwarded(supabase: SupabaseClient, replyId: string): Promise<void> {
	const { error } = await supabase.from(receivedRepliesTable).update({ forwarded_at: new Date().toISOString() }).eq('id', replyId);
	if (error) throw error;
}

function heldRow(heldBecause: HeldReason) {
	return { held_because: heldBecause, approach_id: null, company_number: null };
}

/** Puts the reply on its approach and firm, or holds it with the reason, and says when it was placed. */
export async function markReplyPlaced(supabase: SupabaseClient, replyId: string, placing: ReplyPlacing): Promise<void> {
	const isHeld = 'heldBecause' in placing;
	const placed = isHeld ? heldRow(placing.heldBecause) : { approach_id: placing.approachId, company_number: placing.companyNumber, held_because: null };
	const { error } = await supabase
		.from(receivedRepliesTable)
		.update({ ...placed, placed_at: new Date().toISOString() })
		.eq('id', replyId);
	if (error) throw error;
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { receivedRepliesTable } from './receivedRepliesTable';
import { replyFirstLine } from '$lib/data/receivedReplies/replyFirstLine';
import type { HeldReply } from '$lib/data/receivedReplies/heldReply';
import type { HeldReason } from '$lib/data/receivedReplies/receivedReply';

const mostHeldShown = 200;

function heldReplyOf(row: Record<string, unknown>): HeldReply {
	const subject = row.subject as string;
	const firstLine = replyFirstLine(row.text_body as string, subject);
	return {
		id: row.id as string,
		fromEmail: row.from_email as string,
		subject,
		firstLine,
		receivedAt: row.received_at as string,
		heldBecause: row.held_because as HeldReason
	};
}

/** The replies the site received that moved no firm, the newest first, for the Pipeline and list_held_replies alike. */
export async function readHeldReplies(supabase: SupabaseClient): Promise<HeldReply[]> {
	const held = supabase.from(receivedRepliesTable).select('id, from_email, subject, text_body, received_at, held_because').not('held_because', 'is', null);
	const { data, error } = await held.order('received_at', { ascending: false }).limit(mostHeldShown);
	if (error) throw error;
	return data.map(heldReplyOf);
}

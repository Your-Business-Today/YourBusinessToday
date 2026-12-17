import type { SupabaseClient } from '@supabase/supabase-js';
import { approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { markReplyPlaced } from './receivedReplyRecord';
import { receivedRepliesTable } from './receivedRepliesTable';
import { validateHeldReplyPlacing } from '$lib/data/receivedReplies/validateHeldReplyPlacing';

/** What putting a held reply on a firm did, in the words the page and the connector both say. */
export type HeldReplyOutcome = { isPlaced: boolean; message: string };

const refusals = {
	notHeld: 'No held reply has that id: it may already be on its firm. Nothing was placed.',
	noApproach: 'No approach email of ours was sent to that firm, so the reply cannot answer one. Nothing was placed.'
} as const;

const placedMessage = 'The reply is on the firm, and the firm is at Replied. Record whether they want to hear more on its card or with record_approach_reply.';

async function isHeld(supabase: SupabaseClient, replyId: string): Promise<boolean> {
	const { data, error } = await supabase.from(receivedRepliesTable).select('id').eq('id', replyId).not('held_because', 'is', null).maybeSingle();
	if (error) throw error;
	return data !== null;
}

async function findSentApproach(supabase: SupabaseClient, companyNumber: string): Promise<{ approachId: string; companyNumber: string } | null> {
	const toTheFirm = `company_number.eq.${companyNumber},covered_company_numbers.cs.{${companyNumber}}`;
	const sent = supabase.from(approachTables.approaches).select('id, company_number').eq('state', approachStates.sent).or(toTheFirm);
	const { data, error } = await sent.order('sent_at', { ascending: false }).limit(1).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return { approachId: data.id as string, companyNumber: data.company_number as string };
}

/** Puts a held reply on the approach sent to the firm a person names: the one door for the Pipeline and place_held_reply. */
export async function placeHeldReply(supabase: SupabaseClient, replyId: string, companyNumberGiven: string): Promise<HeldReplyOutcome> {
	const placing = validateHeldReplyPlacing(replyId, companyNumberGiven);
	if (typeof placing === 'string') return { isPlaced: false, message: placing };
	if (!(await isHeld(supabase, placing.replyId))) return { isPlaced: false, message: refusals.notHeld };
	const approach = await findSentApproach(supabase, placing.companyNumber);
	if (approach === null) return { isPlaced: false, message: refusals.noApproach };
	await markReplyPlaced(supabase, placing.replyId, approach);
	return { isPlaced: true, message: placedMessage };
}

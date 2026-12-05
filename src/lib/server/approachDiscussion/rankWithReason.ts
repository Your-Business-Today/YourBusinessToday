import type { SupabaseClient } from '@supabase/supabase-js';
import { discussionKinds, messageRefusal } from '$lib/data/approachDiscussion/discussionRules';
import { postApproachMessage } from './postApproachMessage';
import { rankFirmApproach, type Ranked } from '$lib/server/approachRanking/rankFirmApproach';
import type { Speaker } from './discussionWriter';

/** A move in the ranking as it was asked for: the firm, the place, and why, when a reason was given. */
export type RankAsked = { companyNumber: string; place: unknown; reason: string };

/**
 * Moves a firm's email to a place at Ready to send and, when a reason is given, leaves the move and its reason in
 * the email's discussion. The reason is checked before anything moves. Answers what moved, or why nothing did.
 */
export async function rankWithReason(supabase: SupabaseClient, { companyNumber, place, reason }: RankAsked, speaker: Speaker): Promise<Ranked | string> {
	const hasReason = reason.trim() !== '';
	const refusal = hasReason ? messageRefusal(reason) : null;
	if (refusal !== null) return refusal;
	const ranked = await rankFirmApproach(supabase, companyNumber, place);
	if (typeof ranked === 'string' || !hasReason) return ranked;
	const said = `To place ${ranked.place} of ${ranked.readyCount}: ${reason.trim()}`;
	const notPosted = await postApproachMessage(supabase, ranked.companyNumber, said, speaker, discussionKinds.ranked);
	return notPosted ?? ranked;
}

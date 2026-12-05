import type { SupabaseClient } from '@supabase/supabase-js';
import { discussionKinds, messageRefusal, rewroteWithoutSaying } from '$lib/data/approachDiscussion/discussionRules';
import { insertMessage, findWordingBefore, type Speaker } from './discussionWriter';
import { notWaitingToGo, redraftApproach, type Redrafted } from '$lib/server/approaches/redraftApproach';
import type { ApproachRedraft } from '$lib/server/approaches/validateApproachRedraft';

/**
 * Rewrites an email not yet sent and leaves the rewrite in its discussion: what changed, as its writer put it, with
 * the wording it replaced, so every version stays readable. Answers what the rewrite did, or the refusal.
 */
export async function redraftWithAccount(supabase: SupabaseClient, redraft: ApproachRedraft, whatChanged: string, speaker: Speaker): Promise<Redrafted | string> {
	const isExplained = whatChanged.trim() !== '';
	const refusal = isExplained ? messageRefusal(whatChanged) : null;
	if (refusal !== null) return refusal;
	const { approachId } = redraft;
	const replaced = await findWordingBefore(supabase, approachId);
	if (replaced === null) return notWaitingToGo;
	const redrafted = await redraftApproach(supabase, redraft, speaker.accountId);
	if (typeof redrafted === 'string') return redrafted;
	const body = isExplained ? whatChanged : rewroteWithoutSaying;
	await insertMessage(supabase, { approachId, kind: discussionKinds.redrafted, body, replaced }, speaker);
	return redrafted;
}

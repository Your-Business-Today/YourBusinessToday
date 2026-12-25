import type { SupabaseClient } from '@supabase/supabase-js';
import { approachLimits, approachStates } from '$lib/data/approaches/approachRules';
import { approachTables } from './approachRecord';
import { bodyWithClose } from '$lib/data/approaches/approachClose';
import { redraftStyleRefusal } from '$lib/data/approaches/approachStyle';
import { discussionKinds, messageRefusal } from '$lib/data/approachDiscussion/discussionRules';
import { findWordingBefore, insertMessage, type Speaker } from '$lib/server/approachDiscussion/discussionWriter';
import { keepingLinedUp } from '$lib/server/approachLineUp/keepLinedUp';
import { notWaitingToGo } from './redraftApproach';

const waitingToGo = [approachStates.drafted, approachStates.failed];
const closeUnchanged = 'The email already closes with those words. Nothing was changed.';
const bodyTooLong = `The email would be longer than ${approachLimits.longestBody} characters with that close. Nothing was changed.`;
const closeRewritten = 'The close was rewritten and every other word kept. A lined up email stays lined up; nothing was sent.';

/** What came of a rewrite: the sentence that says so, and whether the close was changed. */
export type CloseAnswer = { said: string; isRewritten: boolean };

/** One email's close, the words to put in its place and why, as its discussion keeps it. */
export type CloseRewrite = { approachId: string; close: string; whatChanged: string };

/**
 * Rewrites only the close of an email waiting to go, keeps every other word, and keeps it lined up when it was: the
 * rest of the email is the wording that was lined up. The rewrite is kept in its discussion with the wording it
 * replaced. Answers what it did, or the refusal.
 */
export async function rewriteApproachClose(supabase: SupabaseClient, rewrite: CloseRewrite, speaker: Speaker): Promise<CloseAnswer> {
	const unexplained = messageRefusal(rewrite.whatChanged);
	if (unexplained !== null) return refused(unexplained);
	const replaced = await findWordingBefore(supabase, rewrite.approachId);
	if (replaced === null) return refused(notWaitingToGo);
	const rewritten = bodyWithClose(replaced.body, rewrite.close);
	if ('refusal' in rewritten) return refused(rewritten.refusal);
	const { body } = rewritten;
	const styleRefusal = redraftStyleRefusal(replaced.subject, body);
	if (styleRefusal !== null) return refused(styleRefusal);
	if (body.length > approachLimits.longestBody) return refused(bodyTooLong);
	if (body === replaced.body) return refused(closeUnchanged);
	await keepingLinedUp(supabase, rewrite.approachId, () => writeBody(supabase, rewrite.approachId, body));
	await insertMessage(supabase, { approachId: rewrite.approachId, kind: discussionKinds.redrafted, body: rewrite.whatChanged, replaced }, speaker);
	return { said: closeRewritten, isRewritten: true };
}

function refused(said: string): CloseAnswer {
	return { said, isRewritten: false };
}

async function writeBody(supabase: SupabaseClient, approachId: string, body: string): Promise<void> {
	const { error } = await supabase.from(approachTables.approaches).update({ body }).eq('id', approachId).in('state', waitingToGo);
	if (error) throw error;
}

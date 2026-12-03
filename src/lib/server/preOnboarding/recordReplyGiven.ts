import type { SupabaseClient } from '@supabase/supabase-js';
import { findRepliedApproach } from './findRepliedApproach';
import { recordApproachReply, type ReplyRecording } from './recordApproachReply';
import { validateApproachReply } from '$lib/data/preOnboarding/validateApproachReply';

/** A reply as typed on a firm's card or given to the connector, before it is checked. */
export type ReplyTyped = { fromEmail: string; companyNumber: string; interest: string; summary: string };

/** What recording did, in the words the page and the connector both say. */
export type ReplyOutcome = { isRecorded: boolean; message: string };

const answers: Record<ReplyRecording, string> = {
	invited: 'Recorded on the lead. The daily run sends them the pre-onboarding questions and a way to book a meeting, with one reminder if nothing comes back.',
	invitedAlready: 'Recorded on the lead. The questions were already queued or sent for this approach, so nothing more goes.',
	stopped: 'Recorded on the lead, and the firm is on the suppressed list: no approach or follow-up will go to it again.'
};

/** Checks the reply, finds the approach it answers and records it: the one door for the Pipeline and record_approach_reply. */
export async function recordReplyGiven(supabase: SupabaseClient, typed: ReplyTyped, actorId: string): Promise<ReplyOutcome> {
	const reply = validateApproachReply(typed.fromEmail, typed.companyNumber, typed.interest, typed.summary);
	if (typeof reply === 'string') return { isRecorded: false, message: reply };
	const approach = await findRepliedApproach(supabase, reply);
	if (typeof approach === 'string') return { isRecorded: false, message: approach };
	const recording = await recordApproachReply(supabase, approach, reply, actorId);
	return { isRecorded: true, message: answers[recording] };
}

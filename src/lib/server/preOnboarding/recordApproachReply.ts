import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables } from '$lib/server/approaches/approachRecord';
import { findClientByCompanyNumber } from '$lib/server/clients/findClientByNumber';
import { invitationsTable } from './preOnboardingRecord';
import { logLeadConversation } from '$lib/server/leadConversations/logLeadConversation';
import { declinedReason } from '$lib/data/approaches/approachRules';
import { replyInterest, type ReplyInterest } from '$lib/data/preOnboarding/preOnboardingRules';
import { ukClockAt } from '$lib/data/ukClock';
import type { ProspectApproach } from '$lib/data/approaches/approach';

const uniqueViolation = '23505';
const emailChannel = 'email';

/** A reply as a Claude read it: who sent it, whether they want to hear more, and what they said in a line. */
export type ApproachReply = { fromEmail: string; interest: ReplyInterest; summary: string };

/** What recording the reply did: queued the questions, found them queued already, or stopped further approaches. */
export type ReplyRecording = 'invited' | 'invitedAlready' | 'stopped';

/**
 * Logs the reply on the firm's lead, then either queues the pre-onboarding questions for the daily run to send, or,
 * when the firm does not want to hear more, puts it and the linked firms its email was regarding on suppressed_companies
 * so nothing is sent to any of them again.
 */
export async function recordApproachReply(supabase: SupabaseClient, approach: ProspectApproach, reply: ApproachReply, actorId: string): Promise<ReplyRecording> {
	const clientId = await findClientByCompanyNumber(supabase, approach.companyNumber);
	if (clientId !== null) await logReplyOnLead(supabase, clientId, reply, actorId);
	if (reply.interest === replyInterest.notInterested) return stopApproaching(supabase, [approach.companyNumber, ...approach.coveredCompanyNumbers]);
	const row = { approach_id: approach.id, company_number: approach.companyNumber, client_id: clientId, to_email: reply.fromEmail, reply_summary: reply.summary, recorded_by: actorId };
	const { error } = await supabase.from(invitationsTable).insert(row);
	if (error?.code === uniqueViolation) return 'invitedAlready';
	if (error) throw error;
	return 'invited';
}

async function logReplyOnLead(supabase: SupabaseClient, clientId: string, reply: ApproachReply, actorId: string): Promise<void> {
	const isInterested = reply.interest === replyInterest.interested;
	const verdict = isInterested ? 'wants to hear more' : 'does not want to hear more';
	const summary = `Replied to our approach from ${reply.fromEmail} and ${verdict}: ${reply.summary}`;
	const conversation = { clientId, personId: null, heldByAccountId: actorId, heldOn: ukClockAt(new Date()).date, channel: emailChannel, summary, dealPoints: '' } as const;
	await logLeadConversation(supabase, conversation, actorId);
}

async function stopApproaching(supabase: SupabaseClient, companyNumbers: string[]): Promise<ReplyRecording> {
	const suppressions = companyNumbers.map((companyNumber) => ({ company_number: companyNumber, reason: declinedReason }));
	const { error } = await supabase.from(approachTables.suppressed).upsert(suppressions, { onConflict: 'company_number', ignoreDuplicates: true });
	if (error) throw error;
	return 'stopped';
}

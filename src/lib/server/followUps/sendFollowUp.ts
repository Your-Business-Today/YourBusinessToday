import type { SupabaseClient } from '@supabase/supabase-js';
import { approachEmailOf } from '$lib/server/approaches/approachEmail';
import { approachReplyAddress } from '$lib/server/receivedReplies/inboundEmailSettings';
import { claimFollowUp, markFollowUp } from './followUpWriter';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { findFollowedUpFirm } from './findFollowedUpFirm';
import { findMessageId } from './keepMessageIds';
import { followUpStates, followUpSubject, tooSoonRefusal, waitingFollowUp, type FollowUp } from '$lib/data/followUps/followUp';
import { readRegisterCompaniesByNumber } from '$lib/server/register/readRegisterCompaniesByNumber';
import { readTodaysSending } from '$lib/server/approaches/readTodaysSending';
import { recordApproachOnLead } from '$lib/server/approaches/recordApproachOnLead';
import { roomLeftToday } from '$lib/data/approaches/sendingWarmUp';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import type { ProspectApproach } from '$lib/data/approaches/approach';
import type { RegisterCompany } from '$lib/server/register/registerCompanyRecord';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

export const followUpRefusals = {
	nothingWritten: 'No follow-up is written to this firm yet. Write one first. Nothing was sent.',
	noRoom: 'Today’s limit of emails is reached, first emails and follow-ups together. The follow-up is kept for another day. Nothing was sent.',
	noThread: 'The first email could not be found at Resend, so a follow-up could not join its thread. Nothing was sent.',
	alreadyGoing: 'The follow-up is being sent, or was rewritten a moment ago. Open the firm again to see. Nothing more was sent.',
	notConfigured: 'Email is not configured on this site, so nothing could go.',
	failed: 'The follow-up could not be sent. It is kept, to try again in a minute.'
} as const;

/** The follow-up as it leaves: the first email's sender, address, footer and stop link, answering the first email's Message-ID. */
function followUpEmailOf(approach: ProspectApproach, messageId: string): TransactionalEmail {
	const email = approachEmailOf(approach, approachReplyAddress());
	return { ...email, headers: { ...email.headers, 'In-Reply-To': messageId, References: messageId } };
}

/**
 * Sends the follow-up written to a firm at Sent, in the thread of its first email, and logs it on the lead of every
 * firm the email was regarding. Refused when the firm has answered or left the list, too soon after the last email, or
 * past the day's limit, which first emails and follow-ups share. Answers what it did, or the refusal.
 */
export async function sendFollowUp(supabase: SupabaseClient, companyNumber: string, actorId: string, now: Date = new Date()): Promise<string | { said: string }> {
	const firm = await findFollowedUpFirm(supabase, companyNumber);
	if (typeof firm === 'string') return firm;
	const { approach, firstSentAt, followUps, regarded } = firm;
	const followUp = waitingFollowUp(followUps);
	if (followUp === null) return followUpRefusals.nothingWritten;
	const tooSoon = tooSoonRefusal(firstSentAt, followUps, now);
	if (tooSoon !== null) return tooSoon;
	const today = await readTodaysSending(supabase);
	if (roomLeftToday(today.limit, today.sentToday) === 0) return followUpRefusals.noRoom;
	const messageId = await findMessageId(supabase, approach.id);
	if (messageId === null) return followUpRefusals.noThread;
	const companies = await readRegisterCompaniesByNumber(supabase, regarded);
	const isClaimed = await claimFollowUp(supabase, followUp, actorId);
	if (!isClaimed) return followUpRefusals.alreadyGoing;
	return deliver(supabase, approach, followUp, { messageId, companies, actorId });
}

type Sending = { messageId: string; companies: Map<string, RegisterCompany>; actorId: string };

async function deliver(supabase: SupabaseClient, approach: ProspectApproach, followUp: FollowUp, { messageId, companies, actorId }: Sending): Promise<string | { said: string }> {
	const firmName = companies.get(approach.companyNumber)?.name ?? approach.firmName;
	const worded = { ...approach, firmName, subject: followUpSubject(approach.subject), body: followUp.body };
	const delivery = await sendTransactionalEmail(followUpEmailOf(worded, messageId));
	if (delivery !== emailDeliveries.sent) {
		await markFollowUp(supabase, followUp.id, followUpStates.failed);
		return delivery === emailDeliveries.skipped ? followUpRefusals.notConfigured : followUpRefusals.failed;
	}
	await markFollowUp(supabase, followUp.id, followUpStates.sent);
	for (const company of companies.values()) await recordApproachOnLead(supabase, worded, company, actorId);
	return { said: `Follow-up sent to ${approach.toEmail}, in the thread of the first email.` };
}

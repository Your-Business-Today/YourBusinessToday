import type { SupabaseClient } from '@supabase/supabase-js';
import { newsletterEmailOf, unsubscribeAddress } from './newsletterEmail';
import { countSentTo, readSignUpsWrittenTo, readSubscribers, recordSending, type Subscriber } from './mailingList';
import { markIssueSent, markSendingStarted } from './newsletterIssueWriter';
import { emailDeliveries } from '$lib/data/emailDelivery';
import { newsletterDeliveries, newslettersSentPerRun, pauseBetweenSendsMilliseconds } from '$lib/data/newsletter/newsletterIssueRules';
import { sendTransactionalEmail } from '$lib/server/email/sendTransactionalEmail';
import type { NewsletterIssue, NewsletterRun } from '$lib/data/newsletter/newsletterIssue';

type Sending = { serviceSupabase: SupabaseClient; issue: NewsletterIssue; run: NewsletterRun };

/**
 * Sends an approved issue to the next of the subscribers still on the list who have not had it, at most a run's worth,
 * each with their own link to leave. A run that reaches everyone marks the issue sent; one that stops part way is
 * carried on by the next, and nobody is written to twice.
 */
export async function sendNewsletterRun(serviceSupabase: SupabaseClient, issue: NewsletterIssue): Promise<NewsletterRun> {
	const waiting = await readSubscribersWaiting(serviceSupabase, issue.id);
	const thisRun = waiting.slice(0, newslettersSentPerRun);
	const run = { sent: 0, failed: 0, stillToGo: waiting.length - thisRun.length, sentInAll: 0, isEmailUnconfigured: false };
	await markSendingStarted(serviceSupabase, issue);
	const sending = { serviceSupabase, issue, run };
	for (const subscriber of thisRun) await sendToOne(sending, subscriber);
	run.sentInAll = await countSentTo(serviceSupabase, issue.id);
	const isFinished = run.stillToGo === 0 && !run.isEmailUnconfigured;
	if (isFinished) await markIssueSent(serviceSupabase, issue.id);
	return run;
}

async function readSubscribersWaiting(serviceSupabase: SupabaseClient, issueId: string): Promise<Subscriber[]> {
	const [subscribers, writtenTo] = await Promise.all([readSubscribers(serviceSupabase), readSignUpsWrittenTo(serviceSupabase, issueId)]);
	return subscribers.filter((subscriber) => !writtenTo.has(subscriber.signUpId));
}

async function sendToOne(sending: Sending, subscriber: Subscriber): Promise<void> {
	const { serviceSupabase, issue, run } = sending;
	if (run.isEmailUnconfigured) return holdForNextRun(run);
	const email = newsletterEmailOf(issue, subscriber.email, unsubscribeAddress(subscriber.unsubscribeToken));
	const delivery = await sendTransactionalEmail(email);
	if (delivery === emailDeliveries.skipped) return markUnconfigured(run);
	const isSent = delivery === emailDeliveries.sent;
	await recordSending(serviceSupabase, issue.id, subscriber.signUpId, isSent ? newsletterDeliveries.sent : newsletterDeliveries.failed);
	if (isSent) run.sent++;
	if (!isSent) run.failed++;
	await pauseForTheRateLimit();
}

function holdForNextRun(run: NewsletterRun): void {
	run.stillToGo++;
}

function markUnconfigured(run: NewsletterRun): void {
	run.isEmailUnconfigured = true;
	holdForNextRun(run);
}

function pauseForTheRateLimit(): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, pauseBetweenSendsMilliseconds));
}

import type { NewsletterRun } from './newsletterIssue';

/** What one run of a send did, and what to do next, in a sentence or two. */
export function describeNewsletterRun(run: NewsletterRun): string {
	if (run.isEmailUnconfigured) return `Stopped: the site’s email is not set up. ${run.sent} sent before it stopped; ${run.stillToGo} still to go.`;
	const failedSentence = run.failed === 0 ? '' : ` ${run.failed} could not be sent and will not be tried again.`;
	if (run.stillToGo > 0) return `Sent to ${run.sent} this run.${failedSentence} ${run.stillToGo} still to go: run send_newsletter_issue again to carry on.`;
	return `Sent to ${run.sent} this run.${failedSentence} Everyone on the list has it: ${run.sentInAll} in all.`;
}

/** The limits an issue of YBT Weekly is held to: the connector checks them first, and migration 0309 states them again. */
export const newsletterIssueLimits = {
	longestSubject: 150,
	longestPreview: 200,
	longestBody: 20000
} as const;

export type NewsletterIssueState = 'draft' | 'approved' | 'sent';

export const newsletterIssueStates = { draft: 'draft', approved: 'approved', sent: 'sent' } as const;

/** How many subscribers one run of the send writes to, so a run ends well inside the site's time limit; the next run carries on. */
export const newslettersSentPerRun = 40;

/** The pause between two emails, so the send stays under Resend's rate of two requests a second. */
export const pauseBetweenSendsMilliseconds = 600;

/** Where a sign-up came from, kept beside the wording it agreed to. */
export const signedUpFromWebsite = 'yourbusiness.today sign-up form';

export type NewsletterDelivery = 'sent' | 'failed';

export const newsletterDeliveries = { sent: 'sent', failed: 'failed' } as const;

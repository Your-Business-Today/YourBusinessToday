import type { SupabaseClient } from '@supabase/supabase-js';
import { companyDetails } from '$lib/data/companyDetails';
import { escapeHtml } from '$lib/data/escapeHtml';
import { sendTransactionalEmail, type EmailDelivery } from '$lib/server/email/sendTransactionalEmail';

/** The organisation whose statement did not come in, and the person who connected its feed. */
export type FeedFailure = { organisationId: string; organisationName: string; connectedBy: string | null; reason: string };

/** Tells the person who connected the feed that last night's statement did not come in and why; skipped when nobody is named. */
export async function tellFeedFailure(supabase: SupabaseClient, failure: FeedFailure): Promise<EmailDelivery> {
	if (failure.connectedBy === null) return 'skipped';
	const { auth } = supabase;
	const { data, error } = await auth.admin.getUserById(failure.connectedBy);
	if (error !== null) return 'failed';
	const { email } = data.user;
	if (email === undefined) return 'skipped';
	return sendTransactionalEmail({ to: email, subject: `${failure.organisationName}: the Starling statement did not come in`, html: bodyOf(failure) });
}

function bodyOf(failure: FeedFailure): string {
	const bankPage = `${companyDetails.websiteUrl}/organisations/${failure.organisationId}/books/bank`;
	return [
		`<p>Last night's Starling statement for ${escapeHtml(failure.organisationName)} did not come into the books.</p>`,
		`<p>${escapeHtml(failure.reason)}</p>`,
		`<p>It is tried again every night. If the token has stopped working, paste a new one on the <a href="${bankPage}">Bank page</a>.</p>`
	].join('');
}

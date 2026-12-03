import type { SupabaseClient } from '@supabase/supabase-js';
import { newsletterTables } from './newsletterIssueRecord';
import { readEveryRow } from '$lib/server/schema/readEveryRow';
import { newsletterDeliveries, type NewsletterDelivery } from '$lib/data/newsletter/newsletterIssueRules';

/** Someone on the list: the address an issue goes to and the token of their own link to leave. */
export type Subscriber = { signUpId: string; email: string; unsubscribeToken: string };

/** How the list stands: everyone still on it, and how many have left. */
export type MailingListCount = { onTheList: number; left: number };

/** Everyone still on the list, the earliest sign-up first. */
export async function readSubscribers(serviceSupabase: SupabaseClient): Promise<Subscriber[]> {
	const rows = await readEveryRow((firstRow, lastRow) =>
		serviceSupabase
			.from(newsletterTables.signUps)
			.select('id, email, unsubscribe_token')
			.is('unsubscribed_at', null)
			.order('signed_up_at')
			.range(firstRow, lastRow)
	);
	return rows.map((row) => ({ signUpId: String(row.id), email: String(row.email), unsubscribeToken: String(row.unsubscribe_token) }));
}

/** The sign-ups an issue has already been written to, sent or failed, so no run writes to one twice. */
export async function readSignUpsWrittenTo(serviceSupabase: SupabaseClient, issueId: string): Promise<Set<string>> {
	const rows = await readEveryRow((firstRow, lastRow) =>
		serviceSupabase.from(newsletterTables.sendings).select('sign_up_id').eq('issue_id', issueId).range(firstRow, lastRow)
	);
	return new Set(rows.map((row) => String(row.sign_up_id)));
}

export async function recordSending(serviceSupabase: SupabaseClient, issueId: string, signUpId: string, delivery: NewsletterDelivery): Promise<void> {
	const sending = { issue_id: issueId, sign_up_id: signUpId, delivery };
	const { error } = await serviceSupabase.from(newsletterTables.sendings).upsert(sending, { onConflict: 'issue_id,sign_up_id' });
	if (error) throw error;
}

/** How many an issue went to, counting only the emails that left. */
export async function countSentTo(serviceSupabase: SupabaseClient, issueId: string): Promise<number> {
	const query = serviceSupabase.from(newsletterTables.sendings).select('sign_up_id', { count: 'exact', head: true });
	const { count, error } = await query.eq('issue_id', issueId).eq('delivery', newsletterDeliveries.sent);
	if (error) throw error;
	return count ?? 0;
}

export async function countMailingList(serviceSupabase: SupabaseClient): Promise<MailingListCount> {
	const everyone = serviceSupabase.from(newsletterTables.signUps).select('id', { count: 'exact', head: true });
	const leavers = serviceSupabase.from(newsletterTables.signUps).select('id', { count: 'exact', head: true }).not('unsubscribed_at', 'is', null);
	const [all, gone] = await Promise.all([everyone, leavers]);
	if (all.error) throw all.error;
	if (gone.error) throw gone.error;
	const left = gone.count ?? 0;
	return { onTheList: (all.count ?? 0) - left, left };
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { signUpsTable } from './newsletterSignUps';

const uuidShape = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The subscriber an unsubscribe link names, with whether they have left already; null for a link that names nobody. */
export type UnsubscribeLink = { signUpId: string; hasLeft: boolean };

/** Reads the subscriber the token names, as the service, since whoever opens the link is not signed in. */
export async function readUnsubscribeLink(serviceSupabase: SupabaseClient, token: string): Promise<UnsubscribeLink | null> {
	const isTokenShaped = uuidShape.test(token);
	if (!isTokenShaped) return null;
	const query = serviceSupabase.from(signUpsTable).select('id, unsubscribed_at');
	const { data, error } = await query.eq('unsubscribe_token', token).maybeSingle();
	if (error) throw error;
	if (data === null) return null;
	return { signUpId: data.id as string, hasLeft: data.unsubscribed_at !== null };
}

/** Takes the subscriber off the list: every send after this skips them. Leaving twice keeps the first date. */
export async function unsubscribeFromNewsletter(serviceSupabase: SupabaseClient, link: UnsubscribeLink): Promise<void> {
	if (link.hasLeft) return;
	const left = { unsubscribed_at: new Date().toISOString() };
	const { error } = await serviceSupabase.from(signUpsTable).update(left).eq('id', link.signUpId);
	if (error) throw error;
}

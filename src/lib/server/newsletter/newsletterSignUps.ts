import type { SupabaseClient } from '@supabase/supabase-js';
import { newsletterConsentWording } from '$lib/data/newsletterSignUp';
import { signedUpFromWebsite } from '$lib/data/newsletter/newsletterIssueRules';

export const signUpsTable = 'newsletter_sign_ups';

/** Keeps the address once, with the words it agreed to; someone who left and signs up again is back on the list. */
export async function recordNewsletterSignUp(serviceSupabase: SupabaseClient, email: string): Promise<void> {
	const signUp = { email, consent_wording: newsletterConsentWording, signed_up_from: signedUpFromWebsite, unsubscribed_at: null };
	const { error } = await serviceSupabase.from(signUpsTable).upsert(signUp, { onConflict: 'email' });
	if (error) throw error;
}

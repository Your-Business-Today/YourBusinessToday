import { getPreOnboardingForClient } from '$lib/server/preOnboarding/getPreOnboardingForClient';
import { readFirstTermsLinks } from './readFirstTermsLinks';
import type { SupabaseClient } from '@supabase/supabase-js';

/** What a lead has given before it signs, as its page shows it: its pre-onboarding answers and its first terms links. */
export async function readBeforeSigning(supabase: SupabaseClient, clientId: string) {
	const [preOnboarding, firstTermsLinks] = await Promise.all([
		getPreOnboardingForClient(supabase, clientId),
		readFirstTermsLinks(supabase, clientId)
	]);
	return { preOnboarding, firstTermsLinks };
}

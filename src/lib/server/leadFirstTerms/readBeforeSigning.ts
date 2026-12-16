import { ukToday } from '$lib/data/ukClock';
import { getPreOnboardingForClient } from '$lib/server/preOnboarding/getPreOnboardingForClient';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { readLeadNo, type LeadNamed } from '$lib/server/leadNo/readLeadNo';
import { readFirstTermsLinks } from './readFirstTermsLinks';
import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * What a lead has given before it signs, as its page shows it: its pre-onboarding answers, its first terms links,
 * and where it stands if it does not go ahead, read as the service on today's UK date.
 */
export async function readBeforeSigning(supabase: SupabaseClient, lead: LeadNamed) {
	const today = ukToday();
	const [preOnboarding, firstTermsLinks, leadNo] = await Promise.all([
		getPreOnboardingForClient(supabase, lead.id),
		readFirstTermsLinks(supabase, lead.id),
		readLeadNo(supabaseServiceClient(), lead, today)
	]);
	return { preOnboarding, firstTermsLinks, leadNo, today };
}

import { sendDuePreOnboarding } from '$lib/server/preOnboarding/sendDuePreOnboarding';
import type { WatchSource } from './watchSource';

export const preOnboardingSourceName = 'pre_onboarding';

/** Emails the pre-onboarding questions and booking link to every firm whose reply was recorded, and the one reminder. */
export const preOnboardingSource: WatchSource = {
	name: preOnboardingSourceName,
	summary: 'emails the pre-onboarding questions and a way to book to every firm that replied wanting to hear more, and one reminder when nothing is back',
	run: (supabase) => sendDuePreOnboarding(supabase)
};

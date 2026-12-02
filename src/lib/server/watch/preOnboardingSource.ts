import { sendDuePreOnboarding } from '$lib/server/preOnboarding/sendDuePreOnboarding';
import { withMeetingInvites } from '$lib/server/preOnboarding/sendDueMeetingInvites';
import type { WatchSource } from './watchSource';

export const preOnboardingSourceName = 'pre_onboarding';

/** Emails the pre-onboarding questions, the one reminder, and the calendar invite of any booked meeting not yet sent. */
export const preOnboardingSource: WatchSource = {
	name: preOnboardingSourceName,
	summary: 'emails the pre-onboarding questions and a way to book to every firm that replied wanting to hear more, one reminder when nothing is back, and the calendar invite for Nigel and the prospect of any booked meeting whose invite did not go',
	run: async (supabase) => withMeetingInvites(supabase, await sendDuePreOnboarding(supabase))
};

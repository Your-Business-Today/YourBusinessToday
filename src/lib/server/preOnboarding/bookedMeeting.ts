import type { MeetingPlace } from '$lib/data/preOnboarding/preOnboardingRules';
import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';

/** An invitation whose prospect has chosen a time and a place to meet. */
export type BookedMeeting = PreOnboardingInvitation & { meetingAt: string; meetingPlace: MeetingPlace };

export function isBookedMeeting(invitation: PreOnboardingInvitation): invitation is BookedMeeting {
	return invitation.meetingAt !== null && invitation.meetingPlace !== null;
}

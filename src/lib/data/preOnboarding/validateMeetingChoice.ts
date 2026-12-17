import { isMeetingPlace, type MeetingPlace } from './preOnboardingRules';

/** The meeting a lead chose, checked against the times still free. */
export type MeetingChoice = { meetingAt: string; meetingPlace: MeetingPlace };

export const bookingRefusals = {
	noTime: 'Choose a meeting time.',
	timeGone: 'That meeting time is no longer free. Choose another.',
	noPlace: 'Choose how you would like to meet.'
} as const;

const noAnswer = '';

/** The meeting chosen, null when none was (booking is optional), or why it is refused. */
export function validateMeetingChoice(given: Record<string, string>, openSlots: string[]): MeetingChoice | null | string {
	const meetingAt = given.meetingAt ?? noAnswer;
	const meetingPlace = given.meetingPlace ?? noAnswer;
	const isNothingChosen = meetingAt === noAnswer && meetingPlace === noAnswer;
	if (isNothingChosen) return null;
	if (meetingAt === noAnswer) return bookingRefusals.noTime;
	if (!openSlots.includes(meetingAt)) return bookingRefusals.timeGone;
	if (!isMeetingPlace(meetingPlace)) return bookingRefusals.noPlace;
	return { meetingAt, meetingPlace };
}

/**
 * The limits of pre_onboarding_invitations (0303) and of the answers page, stated once for the doors, the form and the
 * migration.
 */
export const preOnboardingLimits = { longestReplySummary: 500, longestRole: 100, longestTypedChoice: 100, longestSentence: 500 } as const;

/** Days after the invitation with nothing back before the one reminder goes. */
export const daysBeforeReminder = 3;

/** Where the prospect would like to meet, as meeting_place holds it, with the words the page shows. */
export const meetingPlaceLabels = {
	video_call: 'By video call',
	their_premises: 'At our premises'
} as const;

export type MeetingPlace = keyof typeof meetingPlaceLabels;

export const meetingPlaces = Object.keys(meetingPlaceLabels) as MeetingPlace[];

export function isMeetingPlace(candidate: string): candidate is MeetingPlace {
	return meetingPlaces.some((place) => place === candidate);
}

/** The times of day a meeting can start, on a UK clock, and how far ahead the page offers them. */
export const meetingSlotRules = {
	startTimes: ['10:00', '11:30', '14:00', '15:30'],
	firstWorkingDayAhead: 2,
	workingDaysOffered: 10,
	minutesLong: 60
} as const;

/** Where one invitation has got to, read from its dates. */
export const invitationStages = {
	waitingToSend: 'Questions not sent yet',
	invited: 'Questions sent',
	reminded: 'Reminder sent',
	answered: 'Answered, no meeting yet',
	booked: 'Meeting booked'
} as const;

export type InvitationStage = (typeof invitationStages)[keyof typeof invitationStages];

/** Whether a reply wants to hear more, or asks us to leave the firm alone. */
export const replyInterest = { interested: 'interested', notInterested: 'not_interested' } as const;

export type ReplyInterest = (typeof replyInterest)[keyof typeof replyInterest];

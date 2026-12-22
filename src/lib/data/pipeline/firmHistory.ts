import { declinedReason, optedOutReason, skippedReason } from '../approaches/approachRules';
import { formatUkDayAndTime } from '../britishDate';
import { sentFollowUps, type FollowUp } from '../followUps/followUp';
import { salesMeetingHost } from '../preOnboarding/salesMeetingHost';
import type { PreOnboardingInvitation } from '../preOnboarding/preOnboardingInvitation';
import type { ProspectApproach } from '../approaches/approach';

/** One step a firm took after its email went, with when. */
export type HistoryStep = { at: string; said: string };

/** What is known of a firm after its email: the email, any follow-ups, any reply and what followed it, and why it left the list. */
export type FirmAfterTheEmail = {
	approach: ProspectApproach | null;
	followUps: FollowUp[];
	invitation: PreOnboardingInvitation | null;
	inviteSentAt: string | null;
	suppression: { reason: string; at: string } | null;
};

const leavingSaid: Record<string, string> = {
	[declinedReason]: 'Said no. It is never approached again.',
	[optedOutReason]: 'Asked us to stop. It is never approached again.',
	[skippedReason]: 'Skipped on the Pipeline.'
};

function invitationSteps(invitation: PreOnboardingInvitation, inviteSentAt: string | null): (HistoryStep | null)[] {
	const { repliedAt, invitedAt, remindedAt, answeredAt, meetingAt } = invitation;
	return [
		{ at: repliedAt, said: `Replied wanting to hear more: ${invitation.replySummary}` },
		invitedAt === null ? null : { at: invitedAt, said: 'Sent the questions and a way to book a meeting.' },
		remindedAt === null ? null : { at: remindedAt, said: 'Sent the one reminder.' },
		answeredAt === null ? null : { at: answeredAt, said: 'Answered the questions.' },
		meetingAt === null ? null : { at: answeredAt ?? meetingAt, said: `Booked a meeting with ${salesMeetingHost.name} for ${formatUkDayAndTime(meetingAt)}.` },
		inviteSentAt === null ? null : { at: inviteSentAt, said: `The meeting is in ${salesMeetingHost.name}'s diary.` }
	];
}

function sentStep(approach: ProspectApproach | null): HistoryStep | null {
	if (approach === null || approach.sentAt === null) return null;
	return { at: approach.sentAt, said: `Sent "${approach.subject}" to ${approach.toEmail}.` };
}

function followUpSteps(followUps: FollowUp[]): HistoryStep[] {
	return sentFollowUps(followUps).map(({ sentAt, draftedAt }, index) => ({ at: sentAt ?? draftedAt, said: `Sent follow-up ${index + 1}.` }));
}

/** Everything after the email went, oldest first, as the card and a Claude read it. */
export function historyOf({ approach, followUps, invitation, inviteSentAt, suppression }: FirmAfterTheEmail): HistoryStep[] {
	const sent = sentStep(approach);
	const followed = invitation === null ? [] : invitationSteps(invitation, inviteSentAt);
	const left = suppression === null ? null : { at: suppression.at, said: leavingSaid[suppression.reason] ?? 'Taken off the list.' };
	const steps = [sent, ...followUpSteps(followUps), ...followed, left].filter((step): step is HistoryStep => step !== null);
	return steps.sort((first, second) => first.at.localeCompare(second.at));
}

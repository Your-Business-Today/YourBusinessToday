import { invitationStages, type InvitationStage, type MeetingPlace } from './preOnboardingRules';
import type { PreOnboardingAnswers } from './validatePreOnboardingAnswers';

/** A firm that replied to an approach wanting to hear more: its link to the questions, and how far it has got. */
export type PreOnboardingInvitation = {
	id: string;
	approachId: string;
	companyNumber: string;
	clientId: string | null;
	firmName: string;
	toEmail: string;
	replySummary: string;
	repliedAt: string;
	token: string;
	invitedAt: string | null;
	remindedAt: string | null;
	answeredAt: string | null;
	answers: PreOnboardingAnswers;
	meetingAt: string | null;
	meetingPlace: MeetingPlace | null;
};

/** Where the invitation has got to, read from its dates, the furthest first. */
export function stageOf(invitation: PreOnboardingInvitation): InvitationStage {
	if (invitation.meetingAt !== null) return invitationStages.booked;
	if (invitation.answeredAt !== null) return invitationStages.answered;
	if (invitation.remindedAt !== null) return invitationStages.reminded;
	if (invitation.invitedAt !== null) return invitationStages.invited;
	return invitationStages.waitingToSend;
}

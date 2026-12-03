import type { MeetingPlace } from '$lib/data/preOnboarding/preOnboardingRules';
import type { PreOnboardingAnswers } from '$lib/data/preOnboarding/validatePreOnboardingAnswers';
import type { PreOnboardingInvitation } from '$lib/data/preOnboarding/preOnboardingInvitation';

export const invitationsTable = 'pre_onboarding_invitations';

export const invitationColumns =
	'id, approach_id, company_number, client_id, to_email, reply_summary, replied_at, token, invited_at, reminded_at, answered_at, answers, meeting_at, meeting_place';

/** One row of pre_onboarding_invitations; the firm's name is the register's, filled in by whoever reads it, or left blank. */
export function parseInvitationRow(row: Record<string, unknown>): PreOnboardingInvitation {
	return {
		id: row.id as string,
		approachId: row.approach_id as string,
		companyNumber: row.company_number as string,
		clientId: (row.client_id ?? null) as string | null,
		firmName: '',
		toEmail: row.to_email as string,
		replySummary: row.reply_summary as string,
		repliedAt: row.replied_at as string,
		token: row.token as string,
		invitedAt: (row.invited_at ?? null) as string | null,
		remindedAt: (row.reminded_at ?? null) as string | null,
		answeredAt: (row.answered_at ?? null) as string | null,
		answers: (row.answers ?? {}) as PreOnboardingAnswers,
		meetingAt: (row.meeting_at ?? null) as string | null,
		meetingPlace: (row.meeting_place ?? null) as MeetingPlace | null
	};
}

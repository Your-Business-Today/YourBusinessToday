import { madeUpTogether, type MadeUpRow } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const madeUpToken = '79797979-7979-4979-8979-000000000020';
const address = `/approach/meet/${madeUpToken}`;
const onTheRegister = { company_number: '01234567', name: 'Elm Row Property Care', registered_address: '2 Elm Row, Leeds', postcode: 'LS1 1AA', outcode: 'LS1', sector: 'Property care', company_status: 'active', sic_codes: ['81100'] };

function invitationRow(answeredAt: string | null, answers: Record<string, unknown>): MadeUpRow {
	return {
		id: '79797979-7979-4979-8979-000000000021', approach_id: '79797979-7979-4979-8979-000000000022', company_number: '01234567', client_id: null,
		to_email: 'office@example.com', reply_summary: 'Wants to hear more.', replied_at: '2026-12-15T09:00:00Z', token: madeUpToken,
		invited_at: '2026-12-15T09:05:00Z', reminded_at: null, answered_at: answeredAt, answers, meeting_at: null, meeting_place: null
	};
}

function leadWith(invitation: MadeUpRow) {
	return () => madeUpTogether({ tables: { pre_onboarding_invitations: [invitation], register_companies: [onTheRegister] } });
}

export const preOnboardingAnswersPageAgreement: PageAgreement = {
	route: '/approach/meet/[token]',
	agreed:
		"A lead, with no sign-in, answers the pre-onboarding questions one tap card at a time, with Not sure on every card, can save and come back, and sends them with a meeting time if they would like one; once sent, the page thanks them and offers a time to meet if none is booked.",
	visits: [
		{
			name: 'a lead who saved two answers and came back',
			address,
			isSignedIn: false,
			isEmpty: false,
			madeUp: leadWith(invitationRow(null, { reasonForContact: 'Chasing money', trade: 'Property maintenance and repairs' })),
			mustShow: ['Before we meet Elm Row Property Care', 'Question 1 of 12', 'What made you get in touch?', 'Chasing money', 'Not sure'],
			mustOffer: ['Next', 'Save and come back'],
			rowsAreOnlyRead: 'Each row is one choice on a tap card, picked by tapping it, not a record to open.'
		},
		{
			name: 'a lead who sent their answers without booking',
			address,
			isSignedIn: false,
			isEmpty: false,
			madeUp: leadWith(invitationRow('2026-12-16T10:00:00Z', { reasonForContact: 'Chasing money' })),
			mustShow: ["Thanks. We'll use your answers", 'A time to meet'],
			mustOffer: ['Book the meeting']
		}
	]
};

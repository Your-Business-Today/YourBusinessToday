import { madeUpMeetingId, repliedAndAnswered } from '../madeUp/madeUpLeadView';
import { quotedCompanyId, quotesKept } from '../madeUp/madeUpQuotes';
import { madeUpTogether } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const onTheRegister = { company_number: '01234567', name: 'Elm Row Property Care', registered_address: '2 Elm Row, Leeds', postcode: 'LS1 1AA', outcode: 'LS1', sector: 'Property care', company_status: 'active', sic_codes: ['81100'] };
const meetingTables = { pre_onboarding_invitations: [repliedAndAnswered(quotedCompanyId)], register_companies: [onTheRegister] };

export const meetingSavingsAgreement: PageAgreement = {
	route: '/clients/meetings/[invitationId]',
	agreed:
		"The savings screen staff go through in a firm's first meeting: each office task today and automated, and what that gives back a year after our fee, every figure opening to the answers and assumptions behind it.",
	visits: [
		{
			name: 'a firm that typed its answers',
			address: `/clients/meetings/${madeUpMeetingId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: () => madeUpTogether(quotesKept(), { tables: meetingTables }),
			mustShow: ['Elm Row Property Care', 'by video call', 'Their business today and automated', 'Booking work and appointments', 'What it gives back', 'Net a year, after the fee'],
			mustOffer: ['The lead'],
			rowsAreOnlyRead: 'The tasks are worked out from the answers the firm typed; they are read in the meeting and changed by nobody.'
		}
	]
};

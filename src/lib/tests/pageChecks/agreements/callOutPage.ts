import { madeUpTogether, type MadeUpRow } from '../standIn/madeUpData';
import type { PageAgreement } from './pageAgreement';

const madeUpToken = '58585858-5858-4858-8858-000000000061';
const address = `/call-outs/${madeUpToken}`;

const waitingCallOut: MadeUpRow = {
	id: '58585858-5858-4858-8858-000000000062',
	phone_line_id: '58585858-5858-4858-8858-000000000001',
	agent_call_id: 'made-up-call',
	message: 'Harbour Lane Emergency 2041: URGENT message Ellie took from Sam on 07700 900999. At Flat 4, 2 Elm Row. Water is coming through the ceiling.',
	caller_number: '+447700900999',
	taken_at: '2026-12-24T03:10:00Z',
	accepted_by: null,
	finished_at: null,
	cancelled_at: null,
	line: { number: '+447700900141', organisation: { name: 'Harbour Lane Consulting' } }
};

function openedByJohn(standing: MadeUpRow) {
	const link = { token: madeUpToken, name: 'John Reed', number: '+447700900161', call_out: { ...waitingCallOut, ...standing } };
	return () => madeUpTogether({ tables: { phone_line_call_out_engineers: [link] } });
}

export const callOutPageAgreement: PageAgreement = {
	route: '/call-outs/[token]',
	agreed:
		"An engineer, with no sign-in, opens the link in their text and sees the call-out Ellie took, who has accepted it and the caller's number to ring; they accept it or take it over, say the job is finished, with a tick when the caller has a complaint, or that the caller has cancelled. An ended call-out only says how it ended.",
	visits: [
		{
			name: 'a call-out nobody has accepted',
			address,
			isSignedIn: false,
			isEmpty: false,
			madeUp: openedByJohn({}),
			mustShow: ['Call-out for Harbour Lane Consulting', 'You are John Reed.', 'Nobody has accepted this call-out yet.', 'Water is coming through the ceiling.'],
			mustOffer: ['Accept this call-out', 'The caller has cancelled', 'Ring the caller on 07700 900999']
		},
		{
			name: 'the engineer who accepted it',
			address,
			isSignedIn: false,
			isEmpty: false,
			madeUp: openedByJohn({ accepted_by: 'John Reed' }),
			mustShow: ['John Reed has accepted this call-out.', "The caller has a complaint, so don't ask them for a review"],
			mustOffer: ['The job is finished', 'The caller has cancelled']
		},
		{
			name: 'one another engineer accepted',
			address,
			isSignedIn: false,
			isEmpty: false,
			madeUp: openedByJohn({ accepted_by: 'Sam Cole' }),
			mustShow: ['Sam Cole has accepted this call-out.'],
			mustOffer: ['Take over this call-out', 'The caller has cancelled']
		},
		{
			name: 'a finished one whose details are no longer kept',
			address,
			isSignedIn: false,
			isEmpty: false,
			madeUp: openedByJohn({ accepted_by: 'John Reed', finished_at: '2026-12-24T05:00:00Z', message: '', caller_number: null }),
			mustShow: ['John Reed finished this call-out.', 'The details of this call-out are no longer kept.'],
			mustOffer: []
		}
	]
};

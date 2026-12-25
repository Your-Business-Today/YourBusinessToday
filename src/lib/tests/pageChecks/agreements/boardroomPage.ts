import { boardWithAMeetingCalled, boardWithNoMeetingYet } from '../madeUp/madeUpBoardroom';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import type { PageAgreement } from './pageAgreement';

const boardroomAddress = `/organisations/${madeUpOrganisationId}/boardroom`;

export const boardroomAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/boardroom',
	agreed: "An organisation's board meetings, to a director: each with when it meets, how far it has got and who chairs it, opening to the meeting, and a form that calls the next one.",
	visits: [
		{
			name: 'one meeting called',
			address: boardroomAddress,
			isSignedIn: true,
			isEmpty: false,
			madeUp: boardWithAMeetingCalled,
			mustShow: ['Meetings', '12 Jan 2027'],
			mustOffer: ['Add an item', 'Call the meeting']
		},
		{
			name: 'no meeting called yet',
			address: boardroomAddress,
			isSignedIn: true,
			isEmpty: true,
			madeUp: boardWithNoMeetingYet,
			mustShow: ['No board meeting has been called yet.'],
			mustOffer: ['Call the meeting']
		}
	]
};

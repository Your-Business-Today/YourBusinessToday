import { boardWithAMeetingCalled, madeUpMeetingId } from '../madeUp/madeUpBoardroom';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import type { PageAgreement } from './pageAgreement';

export const boardroomMeetingAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/boardroom/[meetingId]',
	agreed:
		"One meeting of an organisation's board, to a director: when it meets, who chairs it, its agenda, and the director's own Claude to steer, refreshed while the page is open. Until it opens a director rewords or withdraws an item, until it closes a director adds a paper, the company's own decision rule is recorded beside the one in force, and once it has closed the minute-taker writes the minutes.",
	visits: [
		{
			name: 'a meeting called with one item to note',
			address: `/organisations/${madeUpOrganisationId}/boardroom/${madeUpMeetingId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: boardWithAMeetingCalled,
			mustShow: ['Board meeting, 12 Jan 2027 at 10:00', 'Agenda', 'Sam Carter'],
			mustOffer: ['Send the note', 'Change this item', 'Add a paper', 'Our articles say otherwise']
		}
	]
};

import { deadlinesHolding } from '../madeUp/madeUpDeadlines';
import { madeUpTogether, type MadeUpRow } from '../standIn/madeUpData';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import type { PageAgreement } from './pageAgreement';

const meetingId = '61616161-6161-4161-8161-000000000002';
const directorId = '61616161-6161-4161-8161-000000000003';
const boardroomOn = { organisation_id: madeUpOrganisationId, module: 'boardroom', is_on: true };
const viewerOnTheBoard = {
	id: directorId,
	organisation_id: madeUpOrganisationId,
	account_id: madeUpViewer.id,
	director_name: 'Sam Carter',
	named_at: '2026-01-05T09:00:00Z',
	stood_down_at: null
};
const calledMeeting = {
	id: meetingId,
	organisation_id: madeUpOrganisationId,
	meets_at: '2027-01-12T10:00:00Z',
	chair_director_id: directorId,
	called_by_director_id: directorId,
	called_at: '2026-12-10T09:00:00Z',
	opened_at: null,
	closed_at: null
};

const itemToNote = {
	id: '61616161-6161-4161-8161-000000000004',
	meeting_id: meetingId,
	position: 1,
	title: 'The accounts to 31 December',
	purpose: 'noting',
	is_any_other_business: false,
	withdrawn_at: null
};
const closedByTheChair = { meeting_id: meetingId, closed_by_director_id: directorId, closed_at: '2026-12-15T11:00:00Z' };

const quietMeetingTableNames = [
	'boardroom_briefs',
	'boardroom_agenda_papers',
	'boardroom_record_papers',
	'boardroom_rooms',
	'boardroom_decisions',
	'boardroom_decision_rules',
	'boardroom_decision_answers',
	'boardroom_held_contributions',
	'boardroom_held_contribution_answers',
	'boardroom_seat_settings',
	'boardroom_steer_notes',
	'boardroom_actions',
	'boardroom_action_raisings',
	'boardroom_meeting_closings',
	'boardroom_minutes',
	'boardroom_minutes_answers'
];

function boardWith(meetingRows: Record<string, MadeUpRow[]>) {
	const quietMeetingTables = Object.fromEntries(quietMeetingTableNames.map((table) => [table, []]));
	const meetingTables = { boardroom_directors: [viewerOnTheBoard], ...quietMeetingTables, boardroom_agenda_items: [itemToNote], ...meetingRows };
	const organisation = deadlinesHolding({ organisation_modules: [boardroomOn], ...meetingTables });
	return madeUpTogether(organisation, { functions: { ...organisation.functions, boardroom_briefs_in: [] } });
}

const boardWithAMeetingCalled = () => boardWith({ boardroom_meetings: [calledMeeting] });

function boardWithAMeetingClosed() {
	const closedMeeting = { ...calledMeeting, meets_at: '2026-12-15T10:00:00Z', opened_at: '2026-12-15T10:00:00Z', closed_at: closedByTheChair.closed_at };
	return boardWith({ boardroom_meetings: [closedMeeting], boardroom_meeting_closings: [closedByTheChair] });
}

export const boardroomMeetingAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/boardroom/[meetingId]',
	agreed:
		"One meeting of an organisation's board, to a director: when it meets, who chairs it, its agenda, and the director's own Claude to steer, refreshed while the page is open. Until it opens a director rewords or withdraws an item, until it closes a director adds a paper, the company's own decision rule is recorded beside the one in force, and once it has closed the minute-taker writes the minutes.",
	visits: [
		{
			name: 'a meeting called with one item to note',
			address: `/organisations/${madeUpOrganisationId}/boardroom/${meetingId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: boardWithAMeetingCalled,
			mustShow: ['Board meeting, 12 Jan 2027 at 10:00', 'Agenda', 'Sam Carter'],
			mustOffer: ['Send the note', 'Change this item', 'Add a paper', 'Our articles say otherwise']
		},
		{
			name: 'a meeting closed, to the director who writes its minutes',
			address: `/organisations/${madeUpOrganisationId}/boardroom/${meetingId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: boardWithAMeetingClosed,
			mustShow: ['Board meeting, 15 Dec 2026 at 10:00', 'Minutes'],
			mustOffer: ['Write them yourself']
		}
	]
};

import { deadlinesHolding } from './madeUpDeadlines';
import { madeUpOrganisationId } from './madeUpStaffMember';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';
import { madeUpViewer } from '../standIn/madeUpViewer';

export const madeUpMeetingId = '61616161-6161-4161-8161-000000000002';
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
	id: madeUpMeetingId,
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
	meeting_id: madeUpMeetingId,
	position: 1,
	title: 'The accounts to 31 December',
	purpose: 'noting',
	is_any_other_business: false,
	withdrawn_at: null
};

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
	'boardroom_meeting_closings'
];

/** A board with one meeting called and one item to note on its agenda. */
export function boardWithAMeetingCalled(): MadeUpData {
	const quietMeetingTables = Object.fromEntries(quietMeetingTableNames.map((table) => [table, []]));
	const meetingTables = { boardroom_directors: [viewerOnTheBoard], boardroom_meetings: [calledMeeting], boardroom_agenda_items: [itemToNote], ...quietMeetingTables };
	const organisation = deadlinesHolding({ organisation_modules: [boardroomOn], ...meetingTables });
	return madeUpTogether(organisation, { functions: { ...organisation.functions, boardroom_briefs_in: [] } });
}

/** The same board before any meeting has been called. */
export function boardWithNoMeetingYet(): MadeUpData {
	return madeUpTogether(boardWithAMeetingCalled(), { tables: { boardroom_meetings: [], boardroom_agenda_items: [] } });
}

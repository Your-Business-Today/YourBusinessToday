import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { companyColumnFor, insertRaisedTodos, type RaisedTodoRow } from '$lib/server/todos/raiseCompanyTodo';
import { ukClockAt } from '$lib/data/ukClock';
import { ukMeetingDay, ukMeetingTime } from '$lib/data/ukMeetingTime';
import type { BoardroomDirector } from '$lib/data/boardroomDirector';
import type { BoardroomMeeting } from '$lib/data/boardroomMeeting';

/** The meeting the to-dos are for, with the names its notes give. */
export type BriefingOccasion = {
	meeting: BoardroomMeeting;
	organisationName: string;
	calledByName: string;
	calledBy: string;
};

function briefingTitle(meeting: BoardroomMeeting): string {
	return `Brief your Claude for the board meeting on ${ukMeetingDay(meeting.meetsAt)}`;
}

function briefingNotes(occasion: BriefingOccasion): string {
	const meeting = occasion.meeting;
	return (
		`${occasion.calledByName} called a meeting of the board of ${occasion.organisationName} for ` +
		`${ukMeetingTime(meeting.meetsAt)} (UK time). Read its agenda with read_board_meeting ` +
		`(organisation ${meeting.organisationId}, meeting ${meeting.id}) and tell your Claude what you want said on each item; ` +
		'it keeps each brief, private to you, with brief_board_item.'
	);
}

async function briefingRow(occasion: BriefingOccasion, owner: string): Promise<RaisedTodoRow> {
	const meeting = occasion.meeting;
	const meetingClock = ukClockAt(new Date(meeting.meetsAt));
	const company = await companyColumnFor(owner, meeting.organisationId);
	return {
		owner_account_id: owner,
		title: briefingTitle(meeting),
		notes: briefingNotes(occasion),
		due_date: meetingClock.date,
		created_by: occasion.calledBy,
		...company
	};
}

/**
 * A to-do on each director's own list to brief their Claude, carrying the meeting's company where the director
 * may hold it. A to-do on someone else's list hangs under a project task in the to-do rule, so these are written
 * on the server, after the director gate.
 */
export async function addBriefingTodos(occasion: BriefingOccasion, directors: BoardroomDirector[]): Promise<number> {
	const owners = directors.flatMap((director) => (director.accountId === null ? [] : [director.accountId]));
	if (owners.length === 0) return 0;
	const rows = await Promise.all(owners.map((owner) => briefingRow(occasion, owner)));
	const { error } = await insertRaisedTodos(supabaseServiceClient(), rows);
	if (error) throw error;
	return owners.length;
}

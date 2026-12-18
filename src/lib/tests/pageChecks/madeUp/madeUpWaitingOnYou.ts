import { dateDaysAgo } from './madeUpFollowUps';
import { madeUpColleagueId } from './madeUpStaffMember';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpProjectId, projectHolding } from './madeUpProject';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

const viewer = { id: madeUpViewer.id, display_name: 'Sam Carter', email: madeUpViewer.email };
const colleague = { id: madeUpColleagueId, display_name: 'Priya Nair', email: 'priya.nair@example.test' };

/** Two things said to the person and not yet seen: an answer after their ask on a build task, and a task given to them. */
export const madeUpSaidToYou: MadeUpRow[] = [
	{
		id: '99999999-9999-4999-8999-000000000001',
		reason: 'answer',
		goal_id: null,
		task_id: '88888888-8888-4888-8888-000000000951',
		subject_title: 'A surveyor sees the weekly cashflow grid',
		task_status: 'done',
		project_id: madeUpProjectId,
		project_name: 'Harbour Lane Portal',
		author_account_id: madeUpColleagueId,
		body: 'Sam, yes to both questions: the totals row stays and the grid starts on Monday.',
		created_at: `${dateDaysAgo(1)}T09:30:00+00:00`
	},
	{
		id: '99999999-9999-4999-8999-000000000002',
		reason: 'given',
		goal_id: null,
		task_id: '88888888-8888-4888-8888-000000000952',
		subject_title: 'Sign the data processing agreement',
		task_status: 'backlog',
		project_id: madeUpProjectId,
		project_name: 'Harbour Lane Portal',
		author_account_id: madeUpColleagueId,
		body: '',
		created_at: `${dateDaysAgo(2)}T14:00:00+00:00`
	}
];

/** What the Waiting on you page reads: the staff member's frame, the project they own, and what was said to them. */
export function waitingOnYouHolding(said: MadeUpRow[]): MadeUpData {
	return madeUpTogether(projectHolding([]), { functions: { said_to_person: said, account_directory: [viewer, colleague], project_people: [] } });
}

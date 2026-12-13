import { madeUpProjectId } from './madeUpProject';
import { madeUpColleagueId, madeUpStaffMember } from './madeUpStaffMember';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { dateDaysAgo } from './madeUpFollowUps';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

const madeUpNotification = { recipient_id: madeUpViewer.id, goal_id: null, chat_room_id: null, is_read: false };

/** Two notices on the bell: an error the made-up project's system reported, and a colleague's message on a task. */
export const madeUpNotificationRows: MadeUpRow[] = [
	{
		...madeUpNotification,
		id: '55555555-5555-4555-8555-000000000001',
		task_id: null,
		project_error_id: '66666666-6666-4666-8666-000000000001',
		project_errors: { what_failed: 'Timed out reading the valuation sheet', project_id: madeUpProjectId },
		created_at: `${dateDaysAgo(0)}T08:40:00+00:00`
	},
	{
		...madeUpNotification,
		id: '55555555-5555-4555-8555-000000000002',
		task_id: '88888888-8888-4888-8888-000000000901',
		project_error_id: null,
		tasks: { title: 'A surveyor sees the weekly cashflow grid', project_id: madeUpProjectId },
		conversation_messages: { body: 'Can you check the totals row?', author_account_id: madeUpColleagueId },
		created_at: `${dateDaysAgo(1)}T15:10:00+00:00`
	}
];

/** What the Notifications page reads: the staff member's frame and their notifications. */
export function notificationsHolding(notifications: MadeUpRow[]): MadeUpData {
	const colleague = { id: madeUpColleagueId, display_name: 'Priya Nair', email: 'priya.nair@example.test' };
	return madeUpTogether(madeUpStaffMember, { tables: { notifications }, functions: { account_directory: [colleague] } });
}

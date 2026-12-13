import { madeUpColleagueId, madeUpStaffMember } from './madeUpStaffMember';
import { madeUpViewer } from '../standIn/madeUpViewer';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

const accounts = [
	{ email: madeUpViewer.email, credits: 0, is_admin: true, is_restricted: false, joined_at: '2026-01-05T09:00:00Z' },
	{ email: 'priya.nair@example.test', credits: 12, is_admin: false, is_restricted: false, joined_at: '2026-03-02T09:00:00Z' }
];
const staffFlags = [
	{ email: madeUpViewer.email, is_staff: true },
	{ email: 'priya.nair@example.test', is_staff: true }
];

/** One way back in waiting on an administrator and one already confirmed, the trail's first line. */
export const madeUpWaysBackIn: MadeUpRow[] = [
	{
		id: '55555555-5555-4555-8555-000000000002',
		account_id: madeUpColleagueId,
		account_email: 'priya.nair@example.test',
		asked_at: '2026-12-13T10:00:00Z',
		confirmed_by_email: null,
		confirmed_at: null
	},
	{
		id: '55555555-5555-4555-8555-000000000001',
		account_id: madeUpColleagueId,
		account_email: 'priya.nair@example.test',
		asked_at: '2026-11-20T09:00:00Z',
		confirmed_by_email: madeUpViewer.email,
		confirmed_at: '2026-11-20T09:30:00Z'
	}
];

/** What the admin page reads: every account and its staff flag, the build models, and the ways back in. */
export function adminHolding(waysBackIn: MadeUpRow[]): MadeUpData {
	return madeUpTogether(madeUpStaffMember, {
		tables: { second_step_recoveries: waysBackIn, build_models: [], stripe_events: [] },
		functions: { admin_list_users: accounts, admin_list_staff_flags: staffFlags, read_review_model: '' }
	});
}

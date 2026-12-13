import { madeUpProjectId, projectHolding } from './madeUpProject';
import { dateDaysAgo } from './madeUpFollowUps';
import { madeUpTogether, type MadeUpData, type MadeUpRow } from '../standIn/madeUpData';

const madeUpError = { project_id: madeUpProjectId, resolved_at: null };

/** Two errors the made-up project's system reported: one still happening, one resolved. */
export const madeUpErrorRows: MadeUpRow[] = [
	{
		...madeUpError,
		id: '66666666-6666-4666-8666-000000000001',
		what_failed: 'Timed out reading the valuation sheet',
		where_failed: '/jobs/{id}/valuation',
		release: '2026.12.13.2',
		signed_in_role: 'Surveyor',
		occurrence_count: 14,
		first_seen_at: `${dateDaysAgo(3)}T09:12:00+00:00`,
		last_seen_at: `${dateDaysAgo(0)}T08:40:00+00:00`,
		status: 'open'
	},
	{
		...madeUpError,
		id: '66666666-6666-4666-8666-000000000002',
		what_failed: 'The photo upload was refused by storage',
		where_failed: '/progress/photos',
		release: '2026.12.10.1',
		signed_in_role: 'Site manager',
		occurrence_count: 1,
		first_seen_at: `${dateDaysAgo(6)}T14:02:00+00:00`,
		last_seen_at: `${dateDaysAgo(6)}T14:02:00+00:00`,
		status: 'resolved'
	}
];

const madeUpKey = { project_id: madeUpProjectId, key_hash: 'a'.repeat(64), made_at: `${dateDaysAgo(7)}T10:00:00+00:00` };

/** What the Errors page of the made-up project reads: its errors, and its reporting key when one was made. */
export function projectWithErrors(errors: MadeUpRow[], hasKey: boolean): MadeUpData {
	const keys = hasKey ? [madeUpKey] : [];
	return madeUpTogether(projectHolding([]), { tables: { project_errors: errors, project_error_keys: keys } });
}

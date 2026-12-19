import { describe, expect, it, vi } from 'vitest';
import { getSaidToPerson } from './getSaidToPerson';

vi.mock('$lib/server/accounts/getAccountsById', () => ({ getAccountsById: async () => [{ id: 'james', name: 'James Beadle', email: '' }] }));

const nigel = { accountId: 'nigel', accountIds: ['nigel', 'nigel-work'], titleName: 'Nigel' };
const answered = { id: 'm1', reason: 'addressed', goal_id: null, task_id: 't1', subject_title: 'Brain', task_status: 'done', project_id: 'ybt', project_name: 'YBT', author_account_id: 'james', body: 'Nigel, yes.', created_at: '2026-12-17T01:51:41Z' };

function supabaseAnswering(rows: unknown[]) {
	const rpc = vi.fn(async () => ({ data: rows, error: null }));
	return { client: { rpc } as never, rpc };
}

describe('reading what was said to a person', () => {
	it('asks for every login, the name titles use, the last 14 days and the projects in scope', async () => {
		const { client, rpc } = supabaseAnswering([answered]);
		const said = await getSaidToPerson(client, { person: nigel, projectIds: ['ybt'], isStaff: false }, new Date('2026-12-18T13:00:00Z'));
		expect(rpc).toHaveBeenCalledWith('said_to_person', {
			person_ids: ['nigel', 'nigel-work'],
			title_name: 'Nigel',
			since: '2026-12-04',
			project_ids: ['ybt'],
			include_internal: false
		});
		expect(said).toMatchObject([{ subjectId: 't1', authorName: 'James Beadle', count: 1 }]);
	});

	it('reads nothing when no project is in scope', async () => {
		const { client, rpc } = supabaseAnswering([answered]);
		expect(await getSaidToPerson(client, { person: nigel, projectIds: [], isStaff: true })).toEqual([]);
		expect(rpc).not.toHaveBeenCalled();
	});
});

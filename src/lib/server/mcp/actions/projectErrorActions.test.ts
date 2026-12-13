import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ErrorLogStandIn } from '$lib/server/projectErrors/testing/errorLogStandIn.fixture';
import { answerErrorReport } from '$lib/server/projectErrors/errorReportDoor';
import { noReachableProject, notTheOwner } from '../projectAccess';
import { projectErrorActions } from './projectErrorActions';
import { nothingReportedYet } from './describeProjectErrors';
import type { McpCaller } from '../resolveMcpCaller';

const harbour = { id: 'harbour', name: 'Harbour Lane Portal' };
const world = { database: new ErrorLogStandIn() };

vi.mock('$lib/server/projects/getProject', () => ({ getProject: async (_supabase: unknown, id: string) => (id === harbour.id ? harbour : null) }));
vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => world.database.client }));

const callerWith = (owned: string[], member: string[]) =>
	({ accountId: 'joe', ownedProjectIds: owned, memberProjectIds: member, get supabase() { return world.database.client; } }) as unknown as McpCaller;
const owner = callerWith([harbour.id], []);
const member = callerWith([], [harbour.id]);
const stranger = callerWith([], []);

function run(name: string, caller: McpCaller, input = { projectId: harbour.id }): Promise<string> {
	return projectErrorActions.find((action) => action.name === name)!.run(caller, input).then(String);
}

describe('a project error log over the connector', () => {
	beforeEach(() => {
		world.database = new ErrorLogStandIn();
	});

	it('says nothing has been reported on a project that has sent nothing', async () => {
		expect(await run('list_project_errors', member)).toBe(nothingReportedYet);
	});

	it('makes the owner a key the project reports with, and lists what it reports to anyone on the project', async () => {
		const answer = await run('make_project_error_key', owner);
		const key = String(/shown this once: ([0-9a-f]{64})/.exec(answer)?.[1]);
		const report = JSON.stringify({ whatFailed: 'Timeout reading the valuation', whereFailed: '/jobs/{id}/valuation', release: '2026.12.13.2', signedInRole: 'Surveyor' });
		await answerErrorReport(world.database.client, harbour.id, `Bearer ${key}`, report, new Date('2026-12-13T16:00:00Z'));
		const listed = await run('list_project_errors', member);
		expect(listed).toContain('- Open: Timeout reading the valuation — at /jobs/{id}/valuation; once');
		expect(listed).toContain('release 2026.12.13.2, signed in as Surveyor');
	});

	it('refuses a key to anyone but the owner, and the log to anyone not on the project', async () => {
		expect(await run('make_project_error_key', member)).toBe(notTheOwner);
		expect(await run('list_project_errors', stranger)).toBe(noReachableProject);
		expect(world.database.keys).toHaveLength(0);
	});
});

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ErrorLogStandIn } from '$lib/server/projectErrors/testing/errorLogStandIn.fixture';
import { answerErrorReport } from '$lib/server/projectErrors/errorReportDoor';
import { noReachableProject, notTheOwner } from '../projectAccess';
import { projectErrorActions } from './projectErrorActions';
import { nothingReportedYet } from './describeProjectErrors';
import { resolveWords } from '$lib/server/projectErrors/resolveProjectError';
import type { McpCaller } from '../resolveMcpCaller';

const harbour = { id: 'harbour', name: 'Harbour Lane Portal' };
let database = new ErrorLogStandIn();

vi.mock('$lib/server/projects/getProject', () => ({ getProject: async (_supabase: unknown, id: string) => (id === harbour.id ? harbour : null) }));
vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => database.client }));

const callerWith = (owned: string[], member: string[]) =>
	({ accountId: 'joe', ownedProjectIds: owned, memberProjectIds: member, get supabase() { return database.client; } }) as unknown as McpCaller;
const owner = callerWith([harbour.id], []);
const member = callerWith([], [harbour.id]);
const stranger = callerWith([], []);

function run(name: string, caller: McpCaller, input: Record<string, unknown> = { projectId: harbour.id }): Promise<string> {
	return projectErrorActions.find((action) => action.name === name)!.run(caller, input).then(String);
}

describe('a project error log over the connector', () => {
	beforeEach(() => {
		database = new ErrorLogStandIn();
	});

	it('says nothing has been reported on a project that has sent nothing', async () => {
		expect(await run('list_project_errors', member)).toBe(nothingReportedYet);
	});

	it('makes the owner a key the project reports with, and lists what it reports to anyone on the project', async () => {
		const answer = await run('make_project_error_key', owner);
		const key = String(/shown this once: ([0-9a-f]{64})/.exec(answer)?.[1]);
		const report = JSON.stringify({ whatFailed: 'Timeout reading the valuation', whereFailed: '/jobs/{id}/valuation', release: '2026.12.13.2', signedInRole: 'Surveyor' });
		await answerErrorReport(database.client, harbour.id, `Bearer ${key}`, report, new Date('2026-12-13T16:00:00Z'));
		const listed = await run('list_project_errors', member);
		expect(listed).toContain('- Open: Timeout reading the valuation — at /jobs/{id}/valuation; once');
		expect(listed).toContain('release 2026.12.13.2, signed in as Surveyor');
	});

	it('refuses a key to anyone but the owner, and the log to anyone not on the project', async () => {
		expect(await run('make_project_error_key', member)).toBe(notTheOwner);
		expect(await run('list_project_errors', stranger)).toBe(noReachableProject);
		expect(database.keys).toHaveLength(0);
	});
});

describe('resolving a project error over the connector', () => {
	const reported = { id: 'b7d1a0f2-3c4e-4f5a-8b6c-7d8e9f0a1b2c', project_id: harbour.id, what_failed: 'Timeout', where_failed: '/jobs', release: '', signed_in_role: '', occurrence_count: 3, first_seen_at: '2026-12-13T10:00:00Z', last_seen_at: '2026-12-13T16:00:00Z', status: 'open', resolved_at: null };

	beforeEach(() => {
		database = new ErrorLogStandIn();
		database.errors.push({ ...reported });
	});

	it('marks the error resolved for anyone on the project, under who resolved it', async () => {
		expect(await run('resolve_project_error', member, { projectId: harbour.id, errorId: reported.id })).toBe(resolveWords.resolved);
		expect(database.errors[0]).toMatchObject({ status: 'resolved', resolved_by: 'joe' });
		expect(await run('list_project_errors', member)).toContain('- Resolved: Timeout');
	});

	it('refuses an id that is not one, an error of another project, and an error already resolved', async () => {
		expect(await run('resolve_project_error', member, { projectId: harbour.id, errorId: 'not-an-id' })).toContain('The errorId must be an id');
		expect(await run('resolve_project_error', member, { projectId: harbour.id, errorId: '00000000-0000-4000-8000-000000000000' })).toBe(resolveWords.unknownError);
		await run('resolve_project_error', member, { projectId: harbour.id, errorId: reported.id });
		expect(await run('resolve_project_error', member, { projectId: harbour.id, errorId: reported.id })).toBe(resolveWords.alreadyResolved);
		expect(await run('resolve_project_error', stranger, { projectId: harbour.id, errorId: reported.id })).toBe(noReachableProject);
	});
});

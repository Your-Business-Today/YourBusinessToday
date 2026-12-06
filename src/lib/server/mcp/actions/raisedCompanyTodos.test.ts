import { describe, expect, it, vi } from 'vitest';
import { caller, kilnworks } from './companyScope.fixture';
import { addBriefingTodos } from '$lib/server/boardroom/addBriefingTodos';
import { makeRaisedAction } from '$lib/server/boardroom/makeRaisedAction';
import { calledMeeting, nigelsSeat } from '$lib/data/boardroomMeeting.fixtures';
import { tellTheBank } from '$lib/data/boardroomAction.fixtures';
import { parseTodoRecord } from '$lib/server/todos/todoRecord';
import { openWorkActions } from './openWorkActions';
import { waitingActions } from './waitingActions';

const { fixture, raised } = vi.hoisted(() => ({ fixture: () => import('./companyScope.fixture'), raised: [] as Record<string, unknown>[] }));
const tableOfRaisedTodos = { from: () => ({ insert: async (rows: Record<string, unknown>[]) => ({ error: null, count: raised.push(...rows) }) }) };
vi.mock('$lib/server/projects/getSetAsideProjectIds', () => ({ getSetAsideProjectIds: async () => [] }));
vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => tableOfRaisedTodos }));
vi.mock('$lib/server/todos/companyTodoHolder', () => ({ companyHeldBy: async (_: string, organisationId: string) => organisationId }));
vi.mock('$lib/server/todos/getTodos', () => ({ getTodosOwnedBy: async () => raised.map(asRead) }));
vi.mock('$lib/server/conversations/getQuestionsWaitingOn', async () => (await fixture()).questionsModule);
vi.mock('$lib/server/projects/getAssignedTasks', async () => (await fixture()).assignedModule);
vi.mock('$lib/server/projects/getTasksToFollowUp', async () => (await fixture()).followUpsModule);
vi.mock('$lib/server/projects/getTasksNamingPerson', async () => (await fixture()).namingModule);
vi.mock('$lib/server/owed/tasksAtTheirMove', async () => (await fixture()).theirMoveModule);
vi.mock('$lib/server/owed/owingPerson', async () => (await fixture()).owingModule);
vi.mock('$lib/server/owed/peopleOnProjects', async () => (await fixture()).peopleModule);
vi.mock('$lib/server/accounts/getAccountsById', async () => (await fixture()).accountsModule);
vi.mock('$lib/server/conversations/getLatestMessageOnTasks', async () => (await fixture()).latestModule);
vi.mock('$lib/server/goals/getTasklessGoalsRaisedBy', async () => (await fixture()).goalsModule);
vi.mock('$lib/server/projectDocuments/documentInputRequests', async () => (await fixture()).documentInputModule);
vi.mock('$lib/server/organisations/getOrganisation', async () => (await fixture()).organisationModule);
vi.mock('$lib/server/organisations/getProjectsUnderOrganisations', async () => (await fixture()).underModule);
vi.mock('$lib/server/organisations/getOrganisationsOfProjects', async () => (await fixture()).organisationsOfModule);

function asRead(row: Record<string, unknown>, index: number) {
	const read = { id: `raised-${index}`, status: 'to_do', created_at: '2026-12-01T08:00:00Z', project_id: null, organisations: { name: kilnworks.name } };
	return parseTodoRecord({ ...read, ...row });
}

const meeting = { ...calledMeeting, organisationId: kilnworks.id };
const owner = caller.accountId;
const [listWaitingOnMe] = waitingActions;
const [readOpenWork] = openWorkActions;

async function raiseBoardTodos(): Promise<void> {
	raised.length = 0;
	await addBriefingTodos({ meeting, organisationName: kilnworks.name, calledByName: 'Nigel', calledBy: 'nigel' }, [{ ...nigelsSeat, accountId: owner }]);
	const carried = { action: { ...tellTheBank, ownerAccountId: owner }, itemNumber: 1, itemTitle: 'Item 1', decisionId: 'decided', wording: 'Approve.' };
	await makeRaisedAction(tableOfRaisedTodos as never, { meeting, organisationName: kilnworks.name, raisedBy: 'nigel' }, { carried, madeId: 'made' });
}

describe('the to-dos a board meeting raises on no project', () => {
	it('show under the meeting’s company scope in list_waiting_on_me and read_open_work', async () => {
		await raiseBoardTodos();
		const waiting = String(await listWaitingOnMe.run(caller, { organisationId: kilnworks.id }));
		expect(waiting).toContain('Brief your Claude for the board meeting');
		expect(waiting).toContain(tellTheBank.what);
		expect(await readOpenWork.run(caller, { organisationId: kilnworks.id })).toContain(`# You have 2 open items at ${kilnworks.name}`);
	});

	it('sit under the company’s heading in the list of every company', async () => {
		await raiseBoardTodos();
		const answer = String(await listWaitingOnMe.run(caller, {}));
		const headingAt = answer.indexOf(`# ${kilnworks.name}`);
		expect(headingAt).toBeGreaterThan(-1);
		expect(answer.indexOf(tellTheBank.what)).toBeGreaterThan(headingAt);
	});
});

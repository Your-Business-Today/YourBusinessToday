import './companyScopeMocks';
import { describe, expect, it, vi } from 'vitest';
import { caller, kilnworks } from './companyScope.fixture';
import { addBriefingTodos } from '$lib/server/boardroom/addBriefingTodos';
import { makeRaisedAction } from '$lib/server/boardroom/makeRaisedAction';
import { calledMeeting, nigelsSeat } from '$lib/data/boardroomMeeting.fixtures';
import { tellTheBank } from '$lib/data/boardroomAction.fixtures';
import { parseTodoRecord } from '$lib/server/todos/todoRecord';
import { openWorkActions } from './openWorkActions';
import { waitingActions } from './waitingActions';

const { raised } = vi.hoisted(() => ({ raised: [] as Record<string, unknown>[] }));
const tableOfRaisedTodos = { from: () => ({ insert: async (rows: Record<string, unknown>[]) => ({ error: null, count: raised.push(...rows) }) }) };
vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => tableOfRaisedTodos }));
vi.mock('$lib/server/todos/companyTodoHolder', () => ({ companyHeldBy: async (_: string, organisationId: string) => organisationId }));
vi.mock('$lib/server/todos/getTodos', () => ({ getTodosOwnedBy: async () => raised.map(asRead) }));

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

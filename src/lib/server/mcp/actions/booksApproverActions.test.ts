import { beforeEach, describe, expect, it, vi } from 'vitest';
import { recordApproverRefusals } from '$lib/data/books/approvers/recordApproverRefusals';
import type { McpCaller } from '../resolveMcpCaller';

const organisationId = '00000000-0000-4000-8000-000000000338';
const chosen = vi.hoisted(() => ({ choices: [] as unknown[] }));

vi.mock('../organisationModuleGate', () => ({
	moduleAction: (_module: string, definition: { run: (...given: unknown[]) => unknown }) => ({
		...definition,
		run: (caller: unknown, input: unknown) => definition.run(caller, input, { id: organisationId, name: 'Harbour Ltd' })
	})
}));
vi.mock('$lib/server/books/approvers/chosenApprovers', () => ({ chooseApprover: async (_supabase: unknown, choice: unknown) => chosen.choices.push(choice) }));
vi.mock('$lib/server/books/approvers/readRecordApprovers', () => ({
	readRecordApprovers: async () => [{ kind: 'invoice', role: 'manager', isFixed: false, people: ['Ann Lee'] }]
}));

const { booksApproverActions } = await import('./booksApproverActions');

const manager = { accountId: 'ann', isStaff: false, organisationMemberships: [{ organisationId, accountId: 'ann', isManager: true }] };
const member = { accountId: 'bob', isStaff: false, organisationMemberships: [{ organisationId, accountId: 'bob', isManager: false }] };

function setBy(caller: object, input: Record<string, unknown>): Promise<string> {
	const action = booksApproverActions.find((candidate) => candidate.name === 'set_record_approver')!;
	return Promise.resolve(action.run(caller as McpCaller, { organisationId, ...input })).then(String);
}

describe('choosing who approves a kind of record over the connector', () => {
	beforeEach(() => (chosen.choices = []));

	it('keeps a manager’s choice and reads back who that is', async () => {
		const answer = await setBy(manager, { recordKind: 'invoice', approverRole: 'manager' });
		expect(chosen.choices).toEqual([{ organisationId, kind: 'invoice', role: 'manager', setBy: 'ann' }]);
		expect(answer).toContain('Invoices: A manager of the organisation (Ann Lee).');
	});

	it.each([
		['a member who does not manage', member, { recordKind: 'bill', approverRole: 'director' }, recordApproverRefusals.notAManager],
		['the pay run, which always needs a director', manager, { recordKind: 'pay_run', approverRole: 'nobody' }, recordApproverRefusals.kindNotChoosable],
		['a role it does not know', manager, { recordKind: 'bill', approverRole: 'anyone' }, recordApproverRefusals.roleNotKnown]
	])('refuses %s and keeps nothing', async (_, caller, input, refusal) => {
		const answer = await setBy(caller, input);
		expect(answer).toBe(`Nothing was changed. ${refusal}`);
		expect(chosen.choices).toEqual([]);
	});
});

import { beforeAll, describe, expect, it, vi } from 'vitest';
import { anotherCompanyThanFixed } from '../companyScopeAccess';
import { caller, harbourview, ledgerline } from './companyScope.fixture';
import { callerFixedToCompany } from '../companyConnection';
import { openWorkActions } from './openWorkActions';
import { waitingActions } from './waitingActions';
import type { McpCaller } from '../resolveMcpCaller';

const { fixture } = vi.hoisted(() => ({ fixture: () => import('./companyScope.fixture') }));
vi.mock('$lib/server/projects/getSetAsideProjectIds', () => ({ getSetAsideProjectIds: async () => [] }));
vi.mock('$lib/server/conversations/getQuestionsWaitingOn', async () => (await fixture()).questionsModule);
vi.mock('$lib/server/projects/getAssignedTasks', async () => (await fixture()).assignedModule);
vi.mock('$lib/server/projects/getTasksToFollowUp', async () => (await fixture()).followUpsModule);
vi.mock('$lib/server/projects/getTasksNamingPerson', async () => (await fixture()).namingModule);
vi.mock('$lib/server/todos/getTodos', async () => (await fixture()).todosModule);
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

const [listWaitingOnMe] = waitingActions;
const [readOpenWork] = openWorkActions;
const strangerId = '6f1c2d3e-0000-4000-8000-0000000000ff';
let atLedgerline: McpCaller;

beforeAll(async () => {
	const fixed = await callerFixedToCompany(caller, ledgerline.id);
	if (fixed === null) throw new Error('Mira should reach Ledgerline Joinery');
	atLedgerline = fixed;
});

describe('the lists through a connector address fixed to one company', () => {
	it('show only that company’s work with no company passed', async () => {
		const waiting = await listWaitingOnMe.run(atLedgerline, {});
		expect(waiting).toContain('Everything that needs you at Ledgerline Joinery');
		expect(waiting).toContain('Choose the timber supplier');
		expect(waiting).toContain('Buy wood glue');
		expect(waiting).not.toContain('Service the oven');
		expect(waiting).not.toContain('Book the dentist');
		const counted = await readOpenWork.run(atLedgerline, {});
		expect(counted).toContain('# You have 2 open items at Ledgerline Joinery');
		expect(counted).not.toContain('Renew the shop lease');
	});

	it('refuse another company by the field’s name, and say the plain address reaches every company', async () => {
		const refusal = anotherCompanyThanFixed(ledgerline);
		expect(await listWaitingOnMe.run(atLedgerline, { organisationId: harbourview.id })).toBe(refusal);
		expect(await readOpenWork.run(atLedgerline, { organisationId: harbourview.id })).toBe(refusal);
		expect(refusal).toContain('organisationId: this connection is fixed to Ledgerline Joinery');
		expect(refusal).toContain('/api/mcp, reaches every company');
	});

	it('accept the company the connection is fixed to when it is sent as well', async () => {
		const waiting = await listWaitingOnMe.run(atLedgerline, { organisationId: ledgerline.id.toUpperCase() });
		expect(waiting).toContain('Everything that needs you at Ledgerline Joinery');
		expect(waiting).not.toContain('Service the oven');
	});

	it('leave the plain address reading every company, as before', async () => {
		expect(caller.fixedCompany).toBeUndefined();
		expect(await readOpenWork.run(caller, {})).toContain('# You have 7 open items in all');
	});
});

describe('who a company address lets in', () => {
	it('fixes a caller on the company to it, by its name', () => {
		expect(atLedgerline.fixedCompany).toEqual(ledgerline);
		expect(atLedgerline.accountId).toBe(caller.accountId);
	});

	it('refuses someone not on the company, an unknown company and a malformed id alike', async () => {
		const outsider = { ...caller, organisationMemberships: [] } as McpCaller;
		expect(await callerFixedToCompany(outsider, ledgerline.id)).toBeNull();
		expect(await callerFixedToCompany(caller, strangerId)).toBeNull();
		expect(await callerFixedToCompany(caller, 'ledgerline')).toBeNull();
	});
});

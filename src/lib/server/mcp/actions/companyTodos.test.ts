import { describe, expect, it, vi } from 'vitest';
import { caller, harbourview, kilnworks, ledgerline } from './companyScope.fixture';
import { noCompanyTodoHeading } from './companyHeadings';
import { openWorkActions } from './openWorkActions';
import { waitingActions } from './waitingActions';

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

describe('a to-do on no project that carries a company', () => {
	it('shows only in that company’s list, beside the company’s project to-dos', async () => {
		const atHarbourview = await listWaitingOnMe.run(caller, { organisationId: harbourview.id });
		const atLedgerline = await listWaitingOnMe.run(caller, { organisationId: ledgerline.id });
		expect(atHarbourview).toContain('Renew the food hygiene certificate');
		expect(atLedgerline).not.toContain('Renew the food hygiene certificate');
		expect(atLedgerline).toContain('Buy wood glue');
		expect(atHarbourview).not.toContain('Buy wood glue');
	});

	it('gives a company with no project of the person’s its own list from its to-dos alone', async () => {
		const atKilnworks = await listWaitingOnMe.run(caller, { organisationId: kilnworks.id });
		expect(atKilnworks).toContain('Order glaze samples');
		expect(atKilnworks).not.toContain('Book the dentist');
		expect(atKilnworks).not.toContain('Service the oven');
		const counted = await readOpenWork.run(caller, { organisationId: kilnworks.id });
		expect(counted).toContain('# You have one open item at Kilnworks Pottery');
	});

	it('sits under its company’s heading in the list of every company, and only a to-do of no company under its own', async () => {
		const answer = String(await listWaitingOnMe.run(caller, {}));
		const harbourAt = answer.indexOf(`# ${harbourview.name}`);
		const kilnAt = answer.indexOf(`# ${kilnworks.name}`);
		const ledgerAt = answer.indexOf(`# ${ledgerline.name}`);
		const unplacedAt = answer.indexOf(`# ${noCompanyTodoHeading} (1)`);
		expect(answer.indexOf('Renew the food hygiene certificate')).toBeGreaterThan(harbourAt);
		expect(answer.indexOf('Renew the food hygiene certificate')).toBeLessThan(kilnAt);
		expect(answer.indexOf('Order glaze samples')).toBeGreaterThan(kilnAt);
		expect(answer.indexOf('Order glaze samples')).toBeLessThan(ledgerAt);
		expect(answer.indexOf('Book the dentist')).toBeGreaterThan(unplacedAt);
		expect(answer.slice(unplacedAt)).not.toContain('Order glaze samples');
	});
});

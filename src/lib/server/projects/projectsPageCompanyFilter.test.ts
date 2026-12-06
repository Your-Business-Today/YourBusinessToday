import { describe, expect, it, vi } from 'vitest';
import { caller, companyChoices, fernhill, listedProjects, person, personId, quayside, siteSupabase, sideBarPicking, stranger } from './projectsPageCompany.fixture';
import { companyFieldName, companyFilterOf, projectsHrefFor } from '$lib/data/companyFilter';
import { getTasksWaitingOnYou } from '$lib/server/conversations/getTasksWaitingOnYou';
import { getWhatPersonOwes } from '$lib/server/owed/whatPersonOwes';
import { projectsPageWithin, readProjectsPageScope } from './projectsPageScope';
import { readCompanyScope } from '$lib/server/mcp/companyScopeAccess';
import type { CompanyScope } from '$lib/server/owed/companyScope';
import type { FramePicks } from '$lib/components/frame/framePicks';
import type { SupabaseClient } from '@supabase/supabase-js';

const { fixture } = vi.hoisted(() => ({ fixture: () => import('./projectsPageCompany.fixture') }));
vi.mock('$lib/server/projects/getSetAsideProjectIds', () => ({ getSetAsideProjectIds: async () => [] }));
vi.mock('$lib/server/conversations/getOpenQuestionRows', async () => (await fixture()).questionRowsModule);
vi.mock('$lib/server/accounts/getAccountsById', async () => (await fixture()).accountsModule);
vi.mock('$lib/server/organisations/getOrganisation', async () => (await fixture()).organisationModule);
vi.mock('$lib/server/organisations/getProjectsUnderOrganisations', async () => (await fixture()).underModule);
vi.mock('$lib/server/projects/getReachableProjectIds', async () => (await fixture()).reachModule);
vi.mock('$lib/server/projects/getAssignedTasks', async () => (await fixture()).assignedModule);
vi.mock('$lib/server/projects/getTasksToFollowUp', async () => (await fixture()).followUpsModule);
vi.mock('$lib/server/projects/getTasksNamingPerson', async () => (await fixture()).namingModule);
vi.mock('$lib/server/todos/getTodos', async () => (await fixture()).todosModule);
vi.mock('$lib/server/owed/tasksAtTheirMove', async () => (await fixture()).theirMoveModule);

const notFoundStatus = 404;
const projectsAddress = 'https://ybt.example/projects';

function addressNaming(organisationId: string | null): URL {
	const address = new URL(projectsAddress);
	if (organisationId !== null) address.searchParams.set(companyFieldName, organisationId);
	return address;
}

async function readSiteAt(organisationId: string | null, framePicks: FramePicks | null) {
	const scope = await readProjectsPageScope(siteSupabase, personId, addressNaming(organisationId), framePicks);
	const everyWaitingTask = await getTasksWaitingOnYou(siteSupabase, personId);
	return { scope, ...projectsPageWithin(listedProjects, everyWaitingTask, scope) };
}

async function readConnectorAt(organisationId: string) {
	const scope = (await readCompanyScope(caller, { [companyFieldName]: organisationId })) as CompanyScope;
	const { questions } = await getWhatPersonOwes({} as SupabaseClient, person, scope);
	return { scope, questions };
}

const idsOf = (records: { id: string }[]) => records.map((record) => record.id).sort();

describe('the projects page narrowed to one company, beside the connector', () => {
	it('lists the same asks, item for item and count for count, as the connector holds for that company', async () => {
		for (const company of companyChoices) {
			const site = await readSiteAt(company.id, sideBarPicking(fernhill));
			const { scope, questions } = await readConnectorAt(company.id);
			const askedTaskIds = questions.map((question) => question.subjectId).sort();
			expect(site.scope).toEqual(scope);
			expect(idsOf(site.waitingTasks)).toEqual(askedTaskIds);
			expect(site.waitingTasks).toHaveLength(questions.length);
			expect(idsOf(site.projects)).toEqual([...scope.projectIds].sort());
		}
	});

	it('shows Quayside’s two asks and not Fernhill’s when the address names Quayside, whatever the side bar picks', async () => {
		const site = await readSiteAt(quayside.id, sideBarPicking(fernhill));
		expect(idsOf(site.waitingTasks)).toEqual(['boiler', 'deposit']);
	});
});

describe('the projects page with no company in its address', () => {
	it('follows the company picked in the side bar, as before', async () => {
		const { scope, waitingTasks } = await readSiteAt(null, sideBarPicking(fernhill));
		expect(scope.organisation).toEqual(fernhill);
		expect(idsOf(waitingTasks)).toEqual(['churn']);
	});

	it('shows every ask and every project when there is no company to pick', async () => {
		const { scope, waitingTasks, projects } = await readSiteAt(null, sideBarPicking(null));
		expect(scope.organisation).toBeNull();
		expect(idsOf(waitingTasks)).toEqual(['boiler', 'churn', 'deposit']);
		expect(projects).toHaveLength(listedProjects.length);
	});
});

describe('a company the person cannot reach', () => {
	it('is refused as an organisation page refuses it, never read as every company', async () => {
		const refusal = { status: notFoundStatus };
		await expect(readSiteAt(stranger.id, sideBarPicking(fernhill))).rejects.toMatchObject(refusal);
		await expect(readSiteAt('not-an-id', sideBarPicking(fernhill))).rejects.toMatchObject(refusal);
	});
});

describe('the company choices', () => {
	it('offers only the companies the person reaches, marks the chosen one and keeps it in the address', () => {
		const filter = companyFilterOf(companyChoices, quayside);
		expect(filter.companies).toEqual([fernhill, quayside]);
		expect(filter.companies).not.toContainEqual(stranger);
		expect(filter.chosenId).toBe(quayside.id);
		expect(projectsHrefFor(quayside)).toBe(`/projects?${companyFieldName}=${quayside.id}`);
	});
});

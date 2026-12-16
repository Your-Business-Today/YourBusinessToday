import { describe, expect, it, vi } from 'vitest';
import { harbourview, ledgerline, mira, standingOf, stranger, tomas } from './waitingOnYou.fixture';
import { load } from '../../../routes/waiting-on-you/+page.server';
import { noCompanyTodoHeading } from '$lib/server/mcp/actions/companyHeadings';
import { nothingWaiting } from '$lib/server/mcp/actions/describeWaitingQuestions';
import { waitingActions } from '$lib/server/mcp/actions/waitingActions';
import { waitingSectionKinds } from '$lib/server/mcp/actions/waitingSections';
import type { WaitingOnYouPage, WaitingPanel } from '$lib/data/waitingOnYou';
const { fixture } = vi.hoisted(() => ({ fixture: () => import('./waitingOnYou.fixture') }));
vi.mock('$lib/server/mcp/resolveAccountStanding', async () => (await fixture()).standingModule);
vi.mock('$lib/server/payments/supabaseServiceClient', async () => (await fixture()).serviceModule);
vi.mock('$lib/server/organisations/leadOrganisations', async () => (await fixture()).pickableModule);
vi.mock('$lib/server/conversations/getQuestionsWaitingOn', async () => (await fixture()).questionsModule);
vi.mock('$lib/server/projects/getAssignedTasks', async () => (await fixture()).assignedModule);
vi.mock('$lib/server/projects/getSetAsideProjectIds', () => ({ getSetAsideProjectIds: async () => [] }));
vi.mock('$lib/server/projects/getTasksToFollowUp', async () => (await fixture()).followUpsModule);
vi.mock('$lib/server/projects/getTasksNamingPerson', async () => (await fixture()).namingModule);
vi.mock('$lib/server/todos/getTodos', async () => (await fixture()).todosModule);
vi.mock('$lib/server/owed/tasksAtTheirMove', async () => (await fixture()).theirMoveModule);
vi.mock('$lib/server/owed/owingPerson', async () => (await fixture()).owingModule);
vi.mock('$lib/server/accounts/getAccountsById', async () => (await fixture()).accountsModule);
vi.mock('$lib/server/conversations/getLatestMessageOnTasks', async () => (await fixture()).latestModule);
vi.mock('$lib/server/notifications/getUnreadOnTasks', () => ({ getUnreadOnTasks: async () => new Map() }));
vi.mock('$lib/server/goals/getTasklessGoalsRaisedBy', async () => (await fixture()).goalsModule);
vi.mock('$lib/server/projectDocuments/documentInputRequests', async () => (await fixture()).inputModule);
vi.mock('$lib/server/mcp/actions/documentPeople', async () => (await fixture()).documentModule);
vi.mock('$lib/server/organisations/getOrganisation', async () => (await fixture()).organisationModule);
vi.mock('$lib/server/organisations/getProjectsUnderOrganisations', async () => (await fixture()).underModule);
vi.mock('$lib/server/organisations/getOrganisationsOfProjects', async () => (await fixture()).organisationsOfModule);

const [listWaitingOnMe] = waitingActions;
const countedHeading = /\((\d+)\)/;
const headingsOf = (page: WaitingOnYouPage) => page.groups.map((group) => group.heading);
const panelKeysOf = (page: WaitingOnYouPage) => page.groups.flatMap((group) => group.panels.map((panel) => panel.key));

async function pageFor(accountId: string, query = ''): Promise<WaitingOnYouPage> {
	const locals = { supabase: {}, safeGetSession: async () => ({ user: { id: accountId } }) };
	const event = { locals, url: new URL(`https://yourbusiness.today/waiting-on-you${query}`) };
	const loaded = (await load(event as never)) as { waiting: WaitingOnYouPage };
	return loaded.waiting;
}

async function connectorFor(accountId: string, input: Record<string, unknown> = {}): Promise<string> {
	const caller = { ...(await standingOf(null, accountId)), supabase: {} };
	return String(await listWaitingOnMe.run(caller as never, input));
}

function markerOf(panel: WaitingPanel, groupHeading: string | null): string {
	if (groupHeading === noCompanyTodoHeading) return `# ${noCompanyTodoHeading}`;
	if (panel.key === waitingSectionKinds.nothingAsked) return nothingWaiting;
	return panel.heading;
}

function expectSameAsConnector(page: WaitingOnYouPage, text: string): void {
	let cursor = 0;
	const lineAt = (marker: string) => {
		const at = text.indexOf(marker, cursor);
		expect(at, `"${marker}" in its place`).toBeGreaterThanOrEqual(0);
		cursor = at + marker.length;
		return text.slice(at, text.indexOf('\n', at));
	};
	for (const { heading, panels } of page.groups) {
		if (heading !== null && heading !== noCompanyTodoHeading) lineAt(`# ${heading}`);
		for (const panel of panels) {
			const headingLine = lineAt(markerOf(panel, heading));
			const shownCount = Number(countedHeading.exec(headingLine)?.[1] ?? panel.count);
			expect(shownCount, panel.heading).toBe(panel.count);
			panel.rows.forEach((row) => lineAt(row.title));
		}
	}
	const itemLines = text.split('\n').filter((line) => line.startsWith('- '));
	expect(itemLines).toHaveLength(page.groups.flatMap(({ panels }) => panels).reduce((sum, { count }) => sum + count, 0));
}

describe('the Waiting on you page and list_waiting_on_me', () => {
	it('show the same sections, items and counts across every company', async () => {
		const page = await pageFor(mira.id);
		expectSameAsConnector(page, await connectorFor(mira.id));
		expect(headingsOf(page)).toEqual([harbourview.name, ledgerline.name, noCompanyTodoHeading]);
	});

	it('show the same sections, in the connector order, for one company, under no company heading', async () => {
		const ledgerPage = await pageFor(mira.id, `?organisationId=${ledgerline.id}`);
		const harbourPage = await pageFor(mira.id, `?organisationId=${harbourview.id}`);
		expectSameAsConnector(ledgerPage, await connectorFor(mira.id, { organisationId: ledgerline.id }));
		expectSameAsConnector(harbourPage, await connectorFor(mira.id, { organisationId: harbourview.id }));
		expect(headingsOf(ledgerPage)).toEqual([null]);
		expect(panelKeysOf(ledgerPage)).toEqual(['asks-information', 'documentInput', 'todos', 'assigned', 'followUps', 'named']);
		expect(panelKeysOf(harbourPage)).toEqual(['tasklessGoals', 'asks-setup', 'todos', 'assigned', 'named']);
	});

	it('puts no company headings over work that is all one company’s, with no address narrowing it', async () => {
		const page = await pageFor(tomas.id);
		expect(headingsOf(page)).toEqual([null]);
		expectSameAsConnector(page, await connectorFor(tomas.id));
	});

	it('refuses an organisation the person cannot reach', async () => {
		await expect(pageFor(mira.id, `?organisationId=${stranger.id}`)).rejects.toMatchObject({ status: 404 });
	});
});

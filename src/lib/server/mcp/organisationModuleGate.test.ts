import '$lib/server/testing/supabaseEnvironmentMocks';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { actionsFor } from './actionRegistry';
import { isGatedByModuleRule, moduleAction, moduleNotSwitchedOn, moduleOrganisationField } from './organisationModuleGate';
import { objectSchema, type McpAction } from './actionTypes';
import { filingsThatOpenALeadsOrganisation } from './leadOrganisationFiling';
import { organisationModules, type OrganisationModule } from '$lib/data/organisationModules';
import type { AccountStanding } from './resolveAccountStanding';
import type { McpCaller } from './resolveMcpCaller';

const switchedOnModules = vi.hoisted(() => ({ current: [] as string[] }));
vi.mock('$lib/server/organisations/getOrganisation', () => ({
	getOrganisation: async (_supabase: unknown, organisationId: string) =>
		organisationId === 'jewel' ? { id: 'jewel', name: 'Jewel Enterprises' } : null
}));
vi.mock('$lib/server/organisations/getSwitchedOnModules', () => ({
	getSwitchedOnModules: async () => switchedOnModules.current
}));

const anAdministrator = { isAdmin: true, isStaff: true } as AccountStanding;
const nigelOnJewel = {
	accountId: 'nigel',
	isStaff: false,
	organisationMemberships: [{ organisationId: 'jewel', accountId: 'nigel', isManager: false }]
} as McpCaller;
const stuartElsewhere = { ...nigelOnJewel, accountId: 'stuart', organisationMemberships: [] } as McpCaller;

const moduleWords: Record<OrganisationModule, RegExp> = {
	books: /(^|_)books?(_|$)/,
	brand: /(^|_)brand(_|$)/,
	business_brain: /(^|_)brain(_|$)/,
	boardroom: /(^|_)boardroom(_|$)/,
	sales: /(^|_)sales(_|$)/,
	news: /(^|_)news(_|$)/,
	chat: /(^|_)chat(_|$)/,
	deadlines: /(^|_)deadlines(_|$)/,
	staff:
		/(^|_)staff(_(member|record|document|leave)|$)|(^|_)(leave|absence)(_|$)|(^|_)pay_(periods?|figures|report|accounts|journal)(_|$)|(^|_)payslips?(_|$)/
};

const readLedger = moduleAction('books', {
	name: 'read_books_ledger',
	area: 'organisations',
	audience: 'everyone',
	isWrite: false,
	summary: 'a ledger',
	inputSchema: objectSchema({ organisationId: { type: 'string' } }, ['organisationId']),
	run: async (_caller, _input, organisation) => `The ledger of ${organisation.name}.`
});

describe('every connector action of a module asks the one rule', () => {
	const everyAction = actionsFor(anAdministrator, null);

	it.each(organisationModules)('an action named for %s is declared as that module', (module) => {
		const named = everyAction.filter((action) => moduleWords[module].test(action.name));
		expect(named.filter((action) => action.module !== module).map((action) => action.name)).toEqual([]);
	});

	it('is built by moduleAction, so it cannot run before the rule says yes', () => {
		const moduleActions = everyAction.filter((action) => action.module !== undefined);
		expect(moduleActions.filter((action) => !isGatedByModuleRule(action)).map((action) => action.name)).toEqual([]);
	});

	it('holds every books action behind the Books rule', () => {
		const booksAreaActions = everyAction.filter((action) => action.area === 'books');
		expect(booksAreaActions.length).toBeGreaterThan(0);
		const ungated = booksAreaActions.filter((action) => action.module !== 'books' || !isGatedByModuleRule(action));
		expect(ungated.map((action) => action.name)).toEqual([]);
	});

	it('names the organisation it works on, or the lead whose organisation its filing opens', () => {
		const moduleActions = everyAction.filter((action) => action.module !== undefined);
		const isNamed = ({ inputSchema }: McpAction) => (inputSchema.required as string[]).includes(moduleOrganisationField);
		const opensALeads = ({ name }: McpAction) => filingsThatOpenALeadsOrganisation.has(name);
		const unnamed = moduleActions.filter((action) => !isNamed(action) && !opensALeads(action));
		expect(unnamed.map((action) => action.name)).toEqual([]);
	});
});

describe('moduleAction', () => {
	beforeEach(() => {
		switchedOnModules.current = [];
	});

	it('refuses while the module is off, however reachable the organisation', async () => {
		expect(await readLedger.run(nigelOnJewel, { organisationId: 'jewel' })).toBe(moduleNotSwitchedOn('books'));
	});

	it('refuses someone who does not reach the organisation, with the module on', async () => {
		switchedOnModules.current = ['books'];
		expect(await readLedger.run(stuartElsewhere, { organisationId: 'jewel' })).toBe(moduleNotSwitchedOn('books'));
	});

	it('runs for someone on the organisation once the module is on', async () => {
		switchedOnModules.current = ['books'];
		expect(await readLedger.run(nigelOnJewel, { organisationId: 'jewel' })).toBe('The ledger of Jewel Enterprises.');
		expect(isGatedByModuleRule(readLedger)).toBe(true);
	});
});

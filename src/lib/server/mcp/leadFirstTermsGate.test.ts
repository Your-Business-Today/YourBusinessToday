import '$lib/server/testing/supabaseEnvironmentMocks';
import { describe, expect, it, vi } from 'vitest';
import { readActionDefinitions, type ActionDefinition } from '$lib/tests/emailSendingReach/actionDefinitions';
import { SymbolReach } from '$lib/tests/emailSendingReach/symbolReach';
import { sourceKind } from '$lib/data/sourceKind';
import { whatALeadCanHaveKept } from '$lib/server/leadFirstTerms/sourceKindsFiled';
import type { AccountStanding } from './resolveAccountStanding';
import type { McpCaller } from './resolveMcpCaller';

const heldBack = 'Acme has not accepted the first terms. Nothing was done.';
vi.mock('$lib/server/leadFirstTerms/firstTermsHold', () => ({ refusalUntilFirstTermsAccepted: async () => heldBack }));

const { actionsFor } = await import('./actionRegistry');
const { runAction } = await import('./runAction');
const { actionsHeldUntilFirstTermsAccepted, firstTermsRefusalOf } = await import('./leadFirstTermsGate');

const anAdministrator = { isAdmin: true, isStaff: true } as AccountStanding;
const everyAction = actionsFor(anAdministrator, null);
const definitions = readActionDefinitions(new Set(everyAction.map((action) => action.name)));

const doorsThatKeepALeadsMaterial = [
	{ fromPath: 'src/lib/server/workflowMap/fileWorkflowMap.ts', name: 'fileWorkflowMap' },
	{ fromPath: 'src/lib/server/businessBrain/fileBusinessBrainSource.ts', name: 'fileBusinessBrainSource' },
	{ fromPath: 'src/lib/server/businessBrain/grantBusinessBrainFileUpload.ts', name: 'grantBusinessBrainFileUpload' },
	{ fromPath: 'src/lib/server/businessBrain/recordBusinessBrainFile.ts', name: 'recordBusinessBrainFile' }
];

/** Actions that run another action only through runAction, which asks the gate of the action they run. */
const actionsRunningOthersThroughTheGate = new Set(['answer_turn']);
const anOrganisation = { organisationId: '22222222-2222-4222-8222-222222222222' };

const reachOfEachDoor = doorsThatKeepALeadsMaterial.map((door) => new SymbolReach(door));
const timeToFollowEveryAction = 60_000;

function reachesADoor(definition: ActionDefinition): boolean {
	return reachOfEachDoor.some((reach) => reach.fromNode(definition.code, definition.sourceModule));
}

describe('the connector holds back every door that keeps a lead’s own material', () => {
	it('holds back every action that reaches a filing or an upload of a lead’s material', () => {
		const filers = definitions.filter(reachesADoor).map((definition) => definition.name);
		expect(filers.length).toBeGreaterThan(0);
		const ungated = filers.filter((name) => !actionsHeldUntilFirstTermsAccepted.has(name));
		expect(ungated.filter((name) => !actionsRunningOthersThroughTheGate.has(name))).toEqual([]);
	}, timeToFollowEveryAction);

	it('names only actions the connector offers', () => {
		const offered = new Set(everyAction.map((action) => action.name));
		expect([...actionsHeldUntilFirstTermsAccepted].filter((name) => !offered.has(name))).toEqual([]);
	});

	it('asks the first terms of every held action, and of no other', async () => {
		for (const name of actionsHeldUntilFirstTermsAccepted) {
			expect(await firstTermsRefusalOf(name, anOrganisation), name).toContain(heldBack);
		}
		expect(await firstTermsRefusalOf('read_workflow_map', anOrganisation)).toBeNull();
	});

	it('lets a page from a website be filed for a lead before the first terms, and still refuses an upload', async () => {
		const fromAWebsite = { ...anOrganisation, sourceTitle: 'Their website', sourceKind: sourceKind.public };
		expect(await firstTermsRefusalOf('file_business_brain_page', fromAWebsite)).toBeNull();
		expect(await firstTermsRefusalOf('file_workflow_map', { ...anOrganisation, sourceKind: sourceKind.told })).toBeNull();
		expect(await firstTermsRefusalOf('grant_business_brain_file_upload', fromAWebsite)).toBe(heldBack);
		expect(await firstTermsRefusalOf('start_business_brain_domain_check', fromAWebsite)).toBe(heldBack);
	});

	it('lets the workflow map run and the domain run start, since they draft from what was told and what is public', async () => {
		expect(await firstTermsRefusalOf('start_workflow_map_run', anOrganisation)).toBeNull();
		expect(await firstTermsRefusalOf('start_business_brain_domain_run', anOrganisation)).toBeNull();
	});

	it('says what can be kept now when it refuses a filing of their own systems', async () => {
		const fromTheirMail = { ...anOrganisation, sourceTitle: 'Mail thread' };
		expect(await firstTermsRefusalOf('file_business_brain_page', fromTheirMail)).toBe(`${heldBack} ${whatALeadCanHaveKept}`);
	});

	it('refuses a held action at the dispatcher, before it runs', async () => {
		const caller = { ...anAdministrator, accountId: '', supabase: {} } as unknown as McpCaller;
		expect(await runAction(caller, 'grant_business_brain_file_upload', anOrganisation)).toBe(heldBack);
	});
});

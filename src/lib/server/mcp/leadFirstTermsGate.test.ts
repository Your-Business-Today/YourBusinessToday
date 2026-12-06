import '$lib/server/testing/supabaseEnvironmentMocks';
import { describe, expect, it, vi } from 'vitest';
import { readActionDefinitions, type ActionDefinition } from '$lib/tests/emailSendingReach/actionDefinitions';
import { SymbolReach } from '$lib/tests/emailSendingReach/symbolReach';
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
			expect(await firstTermsRefusalOf(name, anOrganisation), name).toBe(heldBack);
		}
		expect(await firstTermsRefusalOf('read_workflow_map', anOrganisation)).toBeNull();
	});

	it('refuses a held action at the dispatcher, before it runs', async () => {
		const caller = { ...anAdministrator, accountId: '', supabase: {} } as unknown as McpCaller;
		expect(await runAction(caller, 'start_workflow_map_run', anOrganisation)).toBe(heldBack);
	});
});

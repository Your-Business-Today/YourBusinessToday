import '$lib/server/testing/supabaseEnvironmentMocks';
import { describe, expect, it, vi } from 'vitest';
import { selfDeclaredLimitRefusals, selfDeclaredLimits } from '$lib/data/selfDeclaredBusiness/selfDeclaredLimits';
import { actionsFor } from './actionRegistry';
import { heldAccountRefusalOf } from './heldAccountGate';
import type { AccountStanding } from './resolveAccountStanding';
import type { McpCaller } from './resolveMcpCaller';

const kept = vi.hoisted(() => ({ count: 0 }));
vi.mock('$lib/server/payments/supabaseServiceClient', () => ({
	supabaseServiceClient: () => ({ from: () => ({ select: () => ({ eq: async () => ({ count: kept.count, error: null }) }) }) })
}));

const ownBusiness = 'own-business';
const heldAccount = { accountId: 'sam', isStaff: false, isAdmin: false, heldOrganisationId: ownBusiness } as McpCaller;
const memberAccount = { accountId: 'jo', isStaff: false, isAdmin: false } as McpCaller;

describe('an account held to the business it opened for itself', () => {
	it('is offered only the onboarding run and its business’s brain, domain and workflow map', () => {
		const names = actionsFor(heldAccount as AccountStanding, null).map(({ name }) => name);
		expect(names).toContain('start_onboarding_run');
		expect(names).toContain('file_business_brain_page');
		expect(names).toContain('read_workflow_map');
		expect(names).not.toContain('create_task');
		expect(names).not.toContain('list_clients');
		expect(names.length).toBeLessThan(actionsFor(memberAccount as AccountStanding, null).length);
	});

	it('is refused any action that names another organisation', async () => {
		const refusal = await heldAccountRefusalOf(heldAccount, 'read_workflow_map', { organisationId: 'another-business' });
		expect(refusal).toBe(selfDeclaredLimitRefusals.anotherBusiness);
		expect(await heldAccountRefusalOf(heldAccount, 'read_workflow_map', { organisationId: ownBusiness })).toBeNull();
	});

	it('is refused pages past the limit, counting every page of a batch', async () => {
		kept.count = selfDeclaredLimits.mostBrainPages - 2;
		const threePages = { organisationId: ownBusiness, pages: [{}, {}, {}] };
		expect(await heldAccountRefusalOf(heldAccount, 'file_business_brain_pages', threePages)).toBe(selfDeclaredLimitRefusals.tooManyPages);
		expect(await heldAccountRefusalOf(heldAccount, 'file_business_brain_page', { organisationId: ownBusiness })).toBeNull();
	});

	it('is refused a file too large or one file too many', async () => {
		kept.count = 0;
		const largeFile = { organisationId: ownBusiness, byteCount: selfDeclaredLimits.largestFileByteCount + 1 };
		expect(await heldAccountRefusalOf(heldAccount, 'grant_business_brain_file_upload', largeFile)).toBe(selfDeclaredLimitRefusals.fileTooLarge);
		kept.count = selfDeclaredLimits.mostBrainFiles;
		const smallFile = { organisationId: ownBusiness, byteCount: 1 };
		expect(await heldAccountRefusalOf(heldAccount, 'grant_business_brain_file_upload', smallFile)).toBe(selfDeclaredLimitRefusals.tooManyFiles);
	});

	it('leaves every other account as it was', async () => {
		expect(await heldAccountRefusalOf(memberAccount, 'read_workflow_map', { organisationId: 'any' })).toBeNull();
	});
});

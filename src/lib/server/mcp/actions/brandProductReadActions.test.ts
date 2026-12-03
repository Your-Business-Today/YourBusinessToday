import '$lib/server/testing/supabaseEnvironmentMocks';
import './brandKitReadMocks';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { adoptedDecision } from '$lib/brand/testing/decisionFixture';
import { brandKitReadActions } from './brandKitReadActions';
import { builtInTraits } from '$lib/brand/traits/traitCatalogue';
import type { BrandKit } from '$lib/server/brandKits/loadBrandKit';
import type { McpCaller } from '../resolveMcpCaller';
import { brandKitWorld } from './brandKitWorld.fixture';
import { jewelStanding } from './jewelStanding.fixture';

const nigelOnTheProducts = {
	accountId: 'nigel',
	isStaff: false,
	ownedProjectIds: [] as string[],
	memberProjectIds: ['jewel-boats', 'other-site'],
	organisationMemberships: [{ organisationId: 'jewel', accountId: 'nigel', isManager: false }]
} as McpCaller;

const readBrand = brandKitReadActions.find((action) => action.name === 'read_brand')!;

vi.mock('$lib/server/projects/getProject', () => ({
	getProject: async (_supabase: unknown, projectId: string) =>
		({
			'jewel-boats': { id: 'jewel-boats', name: 'Jewel Boats', organisationId: 'jewel' },
			'other-site': { id: 'other-site', name: 'Another website', organisationId: 'another' }
		})[projectId] ?? null
}));

describe('reading a product’s own brand kit', () => {
	beforeEach(() => {
		jewelStanding.switchedOn = ['brand'];
		const decisions = [adoptedDecision('voice.tone', 'all', 'warm and plain')];
		brandKitWorld.kit = { catalogue: builtInTraits, decisions } satisfies BrandKit;
	});

	it('names the product as the brand, read over its organisation’s', async () => {
		const input = { organisationId: 'jewel', projectId: 'jewel-boats' };
		const answer = String(await readBrand.run(nigelOnTheProducts, input));
		expect(answer).toContain('Jewel Boats: 1 decisions in force or proposed');
	});

	it('refuses a project of another organisation, and one the caller is not on', async () => {
		const refusal = /No project you are on belongs to Jewel Enterprises/;
		expect(String(await readBrand.run(nigelOnTheProducts, { organisationId: 'jewel', projectId: 'other-site' }))).toMatch(refusal);
		expect(String(await readBrand.run(nigelOnTheProducts, { organisationId: 'jewel', projectId: 'elsewhere' }))).toMatch(refusal);
	});
});

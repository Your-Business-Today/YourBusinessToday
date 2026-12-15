import '$lib/server/testing/supabaseEnvironmentMocks';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { McpCaller } from './resolveMcpCaller';

const opening = vi.hoisted(() => ({ asked: [] as string[], refusal: null as string | null }));

vi.mock('$lib/server/onboarding/openLeadOrganisation', () => ({
	openLeadOrganisation: async ({ clientId }: { clientId: string }) => {
		opening.asked.push(clientId);
		if (opening.refusal !== null) return { refusal: opening.refusal };
		return { organisation: { id: openedOrganisationId, name: 'Harbour Lane Joinery' }, opening: 'created', companyName: 'Harbour Lane Joinery' };
	}
}));

const { leadOpeningRefusals, withLeadsOrganisation } = await import('./leadOrganisationOpening');
const { filingsThatOpenALeadsOrganisation } = await import('./leadOrganisationFiling');
const { actionsHeldUntilFirstTermsAccepted } = await import('./leadFirstTermsGate');

const openedOrganisationId = '22222222-2222-4222-8222-222222222222';
const leadId = '11111111-1111-4111-8111-111111111111';
const staff = { accountId: 'james', isStaff: true } as unknown as McpCaller;
const contact = { accountId: 'contact', isStaff: false } as unknown as McpCaller;
const aPage = { part: 'expertise', kind: 'fact', title: 'What they sell', body: 'Fire doors.' };

describe('a filing that names a lead opens the lead’s organisation by itself', () => {
	beforeEach(() => {
		Object.assign(opening, { asked: [], refusal: null });
	});

	it('files for the organisation opened for the lead, and no longer names the lead', async () => {
		const filed = await withLeadsOrganisation(staff, 'file_business_brain_page', { clientId: leadId, ...aPage });
		expect(filed).toEqual({ organisationId: openedOrganisationId, ...aPage });
		expect(opening.asked).toEqual([leadId]);
	});

	it('leaves a filing that names its organisation, and every other action, as given', async () => {
		const named = { organisationId: openedOrganisationId, ...aPage };
		expect(await withLeadsOrganisation(staff, 'file_business_brain_page', named)).toBe(named);
		const reading = { clientId: leadId };
		expect(await withLeadsOrganisation(staff, 'read_client', reading)).toBe(reading);
		expect(opening.asked).toEqual([]);
	});

	it.each([
		['neither an organisation nor a lead', staff, { ...aPage }, leadOpeningRefusals.nameOne],
		['both an organisation and a lead', staff, { organisationId: openedOrganisationId, clientId: leadId, ...aPage }, leadOpeningRefusals.notBoth],
		['a lead, from someone who is not staff', contact, { clientId: leadId, ...aPage }, leadOpeningRefusals.staffOnly]
	])('refuses a filing that names %s, and opens nothing', async (naming, caller, input, refusal) => {
		expect(await withLeadsOrganisation(caller, 'file_business_brain_page', input)).toBe(refusal);
		expect(opening.asked).toEqual([]);
	});

	it('refuses a lead id that is not a whole id, and says why a lead cannot be opened', async () => {
		expect(await withLeadsOrganisation(staff, 'file_workflow_map', { clientId: '1111' })).toMatch(/clientId/);
		opening.refusal = 'No company on the register has that id.';
		expect(await withLeadsOrganisation(staff, 'file_workflow_map', { clientId: leadId })).toBe(opening.refusal);
	});

	it('opens only for filings the first terms gate also asks, so own-systems material is still held', () => {
		const unasked = [...filingsThatOpenALeadsOrganisation].filter((name) => !actionsHeldUntilFirstTermsAccepted.has(name));
		expect(unasked).toEqual([]);
	});
});

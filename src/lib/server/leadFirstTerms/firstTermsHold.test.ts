import { beforeEach, describe, expect, it, vi } from 'vitest';

const organisationId = '33333333-3333-4333-8333-333333333333';
const lead = { id: '11111111-1111-4111-8111-111111111111', name: 'Acme', stage: 'lead' };

const doubles = vi.hoisted(() => ({ selfConnected: vi.fn() }));

vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));
vi.mock('$lib/server/onboarding/organisationLinks', () => ({
	findOrganisationLinkById: async () => ({ id: organisationId, name: 'ACME LTD', clientId: lead.id })
}));
vi.mock('$lib/server/clients/getClient', () => ({ getClient: async () => lead }));
vi.mock('./readFirstTermsLinks', () => ({ readFirstTermsLinks: async () => [] }));
vi.mock('$lib/server/selfDeclaredBusiness/selfDeclaredBusinessRecord', () => ({
	readSelfDeclaredBusinessOf: doubles.selfConnected
}));

const { refusalUntilFirstTermsAccepted } = await import('./firstTermsHold');

describe('the first terms hold on a lead’s organisation', () => {
	beforeEach(() => doubles.selfConnected.mockReset());

	it('holds a lead that has accepted no first terms', async () => {
		doubles.selfConnected.mockResolvedValue(null);
		expect(await refusalUntilFirstTermsAccepted(organisationId)).toContain('Acme has not accepted');
	});

	it('never holds an organisation a business opened for itself, which accepted its own terms on opening', async () => {
		doubles.selfConnected.mockResolvedValue({ organisationId, isLinked: true });
		expect(await refusalUntilFirstTermsAccepted(organisationId)).toBeNull();
	});
});

import { vi } from 'vitest';

const { doubles } = vi.hoisted(() => ({ doubles: async () => (await import('./leadOrganisationDoubles.fixture')).doubles }));
vi.mock('$lib/server/payments/supabaseServiceClient', () => ({ supabaseServiceClient: () => ({}) }));
vi.mock('$lib/server/clients/getClient', async () => ({ getClient: (await doubles()).getClient }));
vi.mock('$lib/server/organisations/setOrganisationModule', async () => ({ setOrganisationModule: (await doubles()).setOrganisationModule }));
vi.mock('$lib/server/onboarding/inviteSetUpPerson', async () => ({ inviteSetUpPerson: (await doubles()).inviteSetUpPerson }));
vi.mock('$lib/server/onboarding/organisationLinks', async () => {
	const { findOrganisationLinkById, findOrganisationLinkOfClient, findTopOrganisationNamed } = await doubles();
	return { findOrganisationLinkById, findOrganisationLinkOfClient, findTopOrganisationNamed };
});
vi.mock('$lib/server/onboarding/leadOrganisationRows', async () => {
	const { linkOrganisationToClient, createOrganisationForClient } = await doubles();
	return { linkOrganisationToClient, createOrganisationForClient };
});

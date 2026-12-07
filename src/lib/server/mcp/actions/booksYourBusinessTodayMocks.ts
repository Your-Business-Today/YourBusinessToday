import { vi } from 'vitest';

vi.mock('$lib/server/organisations/getOrganisation', async () => {
	const { blankOrganisationDetails } = await import('$lib/data/organisationRules');
	return { getOrganisation: async (_supabase: unknown, id: string) => ({ ...blankOrganisationDetails, id, parentOrganisationId: null, name: 'Your Business Today' }) };
});
vi.mock('$lib/server/organisations/getSwitchedOnModules', () => ({ getSwitchedOnModules: async () => ['books'] }));

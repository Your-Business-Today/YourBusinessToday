import { vi } from 'vitest';

vi.mock('$lib/server/organisations/getOrganisation', () => ({
	getOrganisation: async (_supabase: unknown, id: string) => ({ id, parentOrganisationId: null, name: 'Jewel Enterprises' })
}));
vi.mock('$lib/server/organisations/getSwitchedOnModules', async () => {
	const { switchedOnModules } = await import('./booksSwitchedOnModules.fixture');
	return { getSwitchedOnModules: async () => switchedOnModules.current };
});

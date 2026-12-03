import { vi } from 'vitest';

vi.mock('$lib/server/organisations/getOrganisation', () => ({
	getOrganisation: async (_supabase: unknown, organisationId: string) =>
		organisationId === 'jewel' ? { id: 'jewel', parentOrganisationId: null, name: 'Jewel Enterprises' } : null
}));
vi.mock('$lib/server/organisations/getSwitchedOnModules', async () => {
	const { jewelStanding } = await import('./jewelStanding.fixture');
	return { getSwitchedOnModules: async () => jewelStanding.switchedOn };
});

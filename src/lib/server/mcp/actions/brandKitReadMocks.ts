import { vi } from 'vitest';

vi.mock('$lib/server/organisations/getOrganisation', () => ({
	getOrganisation: async (_supabase: unknown, organisationId: string) =>
		organisationId === 'jewel' ? { id: 'jewel', parentOrganisationId: null, name: 'Jewel Enterprises' } : null
}));
vi.mock('$lib/server/organisations/getSwitchedOnModules', async () => {
	const { brandKitWorld } = await import('./brandKitWorld.fixture');
	return { getSwitchedOnModules: async () => brandKitWorld.switchedOn };
});
vi.mock('$lib/server/brandKits/loadBrandKit', async () => {
	const { brandKitWorld } = await import('./brandKitWorld.fixture');
	return { loadBrandKit: async () => brandKitWorld.kit };
});

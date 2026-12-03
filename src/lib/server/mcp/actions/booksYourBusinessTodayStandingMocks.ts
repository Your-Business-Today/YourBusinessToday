import { vi } from 'vitest';

vi.mock('$lib/server/organisations/getOrganisation', () => ({
	getOrganisation: async (_supabase: unknown, id: string) => ({ id, parentOrganisationId: null, name: 'Your Business Today' })
}));
vi.mock('$lib/server/organisations/getSwitchedOnModules', async () => {
	const { booksStanding } = await import('./booksStanding.fixture');
	return { getSwitchedOnModules: async () => booksStanding.switchedOn };
});

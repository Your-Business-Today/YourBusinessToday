import { vi } from 'vitest';

vi.mock('$lib/server/organisations/getOrganisation', async () => {
	const { jewel: organisation } = await import('./chatConnectorWorld.fixture');
	return { getOrganisation: async (_supabase: unknown, organisationId: string) => (organisationId === organisation.id ? organisation : null) };
});
vi.mock('$lib/server/organisations/getSwitchedOnModules', async () => {
	const { chatModules } = await import('./chatConnectorWorld.fixture');
	return { getSwitchedOnModules: async () => chatModules.switchedOn };
});
vi.mock('$lib/server/chat/readChatRooms', async () => {
	const { jewelRooms } = await import('./chatConnectorWorld.fixture');
	return { readChatRooms: async () => jewelRooms };
});

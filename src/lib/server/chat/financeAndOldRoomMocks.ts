import { vi } from 'vitest';

vi.mock('$lib/server/chat/readChatRooms', async () => {
	const { finance, oldRoom } = await import('./financeAndOldRoom.fixture');
	return { readChatRooms: async () => [finance, oldRoom] };
});

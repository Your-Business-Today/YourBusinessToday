import './jewelOrganisationMocks';
import { vi } from 'vitest';

vi.mock('$lib/server/brandKits/loadBrandKit', async () => {
	const { brandKitWorld } = await import('./brandKitWorld.fixture');
	return { loadBrandKit: async () => brandKitWorld.kit };
});

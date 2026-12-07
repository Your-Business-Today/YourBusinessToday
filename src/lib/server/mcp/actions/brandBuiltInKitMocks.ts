import './brandJewelMocks';
import { vi } from 'vitest';

vi.mock('$lib/server/organisations/getSwitchedOnModules', () => ({ getSwitchedOnModules: async () => ['brand'] }));
vi.mock('$lib/server/brandKits/loadBrandKit', async () => {
	const { builtInTraits } = await import('$lib/brand/traits/traitCatalogue');
	return { loadBrandKit: async () => ({ catalogue: builtInTraits, decisions: [] }) };
});

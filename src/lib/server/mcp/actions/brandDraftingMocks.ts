import './brandJewelMocks';
import { vi } from 'vitest';

vi.mock('$lib/server/organisations/getSwitchedOnModules', () => ({ getSwitchedOnModules: async () => ['brand'] }));
vi.mock('$lib/server/brandKits/loadBrandKit', async () => {
	const { builtInTraits } = await import('$lib/brand/traits/traitCatalogue');
	return { loadBrandKit: async () => ({ catalogue: builtInTraits, decisions: [] }) };
});
vi.mock('$lib/server/brandKits/keepBrandSummary', () => ({ findBrandSummary: async () => 'Fire safety, plainly said' }));
vi.mock('$lib/server/brandContent/keepContentPiece', async (importOriginal) => {
	const { draftingWorld } = await import('./brandDraftingWorld');
	const keepContentPiece = async (_supabase: unknown, piece: unknown) => `piece-${draftingWorld.kept.push(piece)}`;
	return { ...(await importOriginal<object>()), keepContentPiece };
});

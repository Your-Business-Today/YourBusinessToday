import './brandBuiltInKitMocks';
import { vi } from 'vitest';

vi.mock('$lib/server/brandKits/keepBrandSummary', () => ({ findBrandSummary: async () => 'Fire safety, plainly said' }));
vi.mock('$lib/server/brandContent/keepContentPiece', async (importOriginal) => {
	const { draftingWorld } = await import('./brandDraftingWorld');
	const keepContentPiece = async (_supabase: unknown, piece: unknown) => `piece-${draftingWorld.kept.push(piece)}`;
	return { ...(await importOriginal<object>()), keepContentPiece };
});

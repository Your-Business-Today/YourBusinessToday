import { contractReviewStepsName } from './contractReviewSteps';
import { positionsOwnerOf } from '$lib/server/contractPositions/positionsOwnerOf';
import { readPositionsOf } from '$lib/server/contractPositions/contractPositionStore';
import type { ContractPosition } from '$lib/projectDocuments/positions/contractPosition';
import type { KeptDocument } from '$lib/projectDocuments/projectDocument';
import type { ReviewBasis } from '$lib/projectDocuments/review/documentReview';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The positions a document is reviewed against: its company's, in the company's order; none when its product belongs to no company. */
export async function positionsForDocument(supabase: SupabaseClient, document: KeptDocument): Promise<ContractPosition[]> {
	const organisationId = await positionsOwnerOf(supabase, document.owner);
	if (organisationId === null) return [];
	return readPositionsOf(supabase, organisationId);
}

/** What a review filed now is read against: the positions as they stand, and the steps it followed. */
export async function reviewBasisFor(supabase: SupabaseClient, document: KeptDocument): Promise<ReviewBasis> {
	const positions = await positionsForDocument(supabase, document);
	const positionsUsed = positions.map(({ topic, stance, fallback }) => ({ topic, stance, fallback }));
	return { positionsUsed, reviewedWith: contractReviewStepsName };
}

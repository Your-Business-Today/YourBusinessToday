import { addPositions, changePosition, readPositionsOf, removePosition } from './contractPositionStore';
import { contractPositionLimits as limits } from '$lib/data/contractPositionRules';
import { isUuid } from '$lib/data/isUuid';
import { starterContractPositions } from '$lib/projectDocuments/positions/starterContractPositions';
import { validatePositionGiven } from '$lib/projectDocuments/positions/validatePositionGiven';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Who acts on which company's positions: what every position command needs. */
export type PositionContext = { supabase: SupabaseClient; organisationId: string; accountId: string };

export const tooManyPositions = `A company keeps at most ${limits.mostPositions} positions. Change or take one off first.`;
export const noSuchPosition = 'The company holds no position with that id.';
export const alreadyHasPositions = 'The company already keeps its own positions, so the starter set was not added. Change them instead.';

/** Adds one position at the end of the company's list; the refusal, or null once kept. */
export async function addContractPosition(context: PositionContext, input: Record<string, unknown>): Promise<string | null> {
	const given = validatePositionGiven(input);
	if (typeof given === 'string') return given;
	const { supabase, organisationId, accountId } = context;
	const kept = await readPositionsOf(supabase, organisationId);
	if (kept.length >= limits.mostPositions) return tooManyPositions;
	await addPositions(supabase, organisationId, [given], accountId);
	return null;
}

export async function changeContractPosition(context: PositionContext, positionId: string, input: Record<string, unknown>): Promise<string | null> {
	const given = validatePositionGiven(input);
	if (typeof given === 'string') return given;
	if (!isUuid(positionId)) return noSuchPosition;
	const isChanged = await changePosition(context.supabase, context.organisationId, positionId, given);
	return isChanged ? null : noSuchPosition;
}

export async function removeContractPosition(context: PositionContext, positionId: string): Promise<string | null> {
	if (!isUuid(positionId)) return noSuchPosition;
	const isRemoved = await removePosition(context.supabase, context.organisationId, positionId);
	return isRemoved ? null : noSuchPosition;
}

/** Gives a company with no positions the starter set to edit; the refusal when it already keeps its own. */
export async function startFromStarterPositions(context: PositionContext): Promise<string | null> {
	const { supabase, organisationId, accountId } = context;
	const kept = await readPositionsOf(supabase, organisationId);
	if (kept.length > 0) return alreadyHasPositions;
	await addPositions(supabase, organisationId, starterContractPositions, accountId);
	return null;
}

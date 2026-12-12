import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { ContractPosition, PositionGiven } from '$lib/projectDocuments/positions/contractPosition';
import type { SupabaseClient } from '@supabase/supabase-js';

const positionTable = 'contract_positions';
const positionColumns = 'id, organisation_id, position, topic, stance, fallback, updated_at';

function parsePosition(row: Record<string, unknown>): ContractPosition {
	return {
		id: row.id as string,
		organisationId: row.organisation_id as string,
		position: row.position as number,
		topic: row.topic as string,
		stance: row.stance as string,
		fallback: (row.fallback as string | null) ?? null,
		updatedAt: row.updated_at as string
	};
}

/** The company's contract positions, in its own order. */
export async function readPositionsOf(supabase: SupabaseClient, organisationId: string): Promise<ContractPosition[]> {
	const { data, error } = await supabase.from(positionTable).select(positionColumns).eq('organisation_id', organisationId).order('position');
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data ?? []).map(parsePosition);
}

/** Adds positions after the company's last, in the order given. */
export async function addPositions(supabase: SupabaseClient, organisationId: string, given: PositionGiven[], accountId: string): Promise<void> {
	const kept = await readPositionsOf(supabase, organisationId);
	const rows = given.map((words, index) => ({ organisation_id: organisationId, position: kept.length + index + 1, created_by: accountId, ...words }));
	const { error } = await supabase.from(positionTable).insert(rows);
	if (error !== null) throw error;
}

/** Rewords one of the company's positions; false when it holds none with that id. */
export async function changePosition(supabase: SupabaseClient, organisationId: string, positionId: string, given: PositionGiven): Promise<boolean> {
	const change = { ...given, updated_at: new Date().toISOString() };
	const { data, error } = await supabase.from(positionTable).update(change).eq('id', positionId).eq('organisation_id', organisationId).select('id');
	if (error !== null) throw error;
	return data.length > 0;
}

/** Takes one of the company's positions off; false when it holds none with that id. */
export async function removePosition(supabase: SupabaseClient, organisationId: string, positionId: string): Promise<boolean> {
	const { data, error } = await supabase.from(positionTable).delete().eq('id', positionId).eq('organisation_id', organisationId).select('id');
	if (error !== null) throw error;
	return data.length > 0;
}

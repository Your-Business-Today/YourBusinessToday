import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import type { BreachCorrection, BreachDecision, BreachRecord, DataBreach } from '$lib/data/dataBreaches/dataBreach';
import type { BreachDecisionKind } from '$lib/data/dataBreaches/dataBreachRules';
import type { SupabaseClient } from '@supabase/supabase-js';

export const breachTables = { breaches: 'data_breaches', corrections: 'data_breach_corrections', decisions: 'data_breach_decisions' } as const;

const breachColumns = 'id, found_at, what_happened, who_is_affected, recorded_by_name, recorded_at';
const correctionColumns = 'id, correction, added_by_name, added_at';
const decisionColumns = 'id, decision, reason, told_ico_at, decided_by_name, decided_at';

function breachOf(row: Record<string, unknown>): DataBreach {
	const text = (column: string) => String(row[column]);
	return { id: text('id'), foundAt: text('found_at'), whatHappened: text('what_happened'), whoIsAffected: text('who_is_affected'), recordedByName: text('recorded_by_name'), recordedAt: text('recorded_at') };
}

function correctionOf(row: Record<string, unknown>): BreachCorrection {
	return { id: String(row.id), correction: String(row.correction), addedByName: String(row.added_by_name), addedAt: String(row.added_at) };
}

function decisionOf(row: Record<string, unknown>): BreachDecision {
	const toldIcoAt = row.told_ico_at === null ? null : String(row.told_ico_at);
	return { id: String(row.id), decision: row.decision as BreachDecisionKind, reason: String(row.reason), toldIcoAt, decidedByName: String(row.decided_by_name), decidedAt: String(row.decided_at) };
}

/** Every breach of the organisation with what was added to each, latest found first; none until migration 0355 has run. */
export async function findBreachRecords(supabase: SupabaseClient, organisationId: string): Promise<BreachRecord[]> {
	const { data, error } = await supabase.from(breachTables.breaches).select(breachColumns).eq('organisation_id', organisationId).order('found_at', { ascending: false });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	const breaches = data.map(breachOf);
	const [corrections, decisions] = await Promise.all([findAdded(supabase, organisationId, breachTables.corrections, correctionColumns, 'added_at'), findAdded(supabase, organisationId, breachTables.decisions, decisionColumns, 'decided_at')]);
	return breaches.map((breach) => ({
		...breach,
		corrections: corrections.filter((row) => row.breach_id === breach.id).map(correctionOf),
		decisions: decisions.filter((row) => row.breach_id === breach.id).map(decisionOf)
	}));
}

async function findAdded(supabase: SupabaseClient, organisationId: string, table: string, columns: string, orderedBy: string): Promise<Record<string, unknown>[]> {
	const { data, error } = await supabase.from(table).select(`breach_id, ${columns}`).eq('organisation_id', organisationId).order(orderedBy);
	if (error) throw error;
	return data as unknown as Record<string, unknown>[];
}

export async function findBreachRecord(supabase: SupabaseClient, organisationId: string, breachId: string): Promise<BreachRecord | null> {
	const records = await findBreachRecords(supabase, organisationId);
	return records.find((record) => record.id === breachId) ?? null;
}

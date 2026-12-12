import { breachTables } from './keptDataBreaches';
import type { BreachWriter } from '$lib/data/dataBreaches/dataBreach';
import type { BreachDraft, DecisionDraft } from '$lib/data/dataBreaches/validateDataBreach';
import type { SupabaseClient } from '@supabase/supabase-js';

async function insertRow(supabase: SupabaseClient, table: string, row: Record<string, unknown>): Promise<string> {
	const { data, error } = await supabase.from(table).insert(row).select('id').single();
	if (error) throw error;
	return String(data.id);
}

/** Keeps a breach as first recorded, and gives its id. */
export function keepBreach(supabase: SupabaseClient, organisationId: string, breach: BreachDraft, writer: BreachWriter): Promise<string> {
	const row = { organisation_id: organisationId, found_at: breach.foundAt, what_happened: breach.whatHappened, who_is_affected: breach.whoIsAffected, recorded_by_account_id: writer.accountId, recorded_by_name: writer.name };
	return insertRow(supabase, breachTables.breaches, row);
}

export function keepCorrection(supabase: SupabaseClient, organisationId: string, breachId: string, correction: string, writer: BreachWriter): Promise<string> {
	const row = { organisation_id: organisationId, breach_id: breachId, correction, added_by_account_id: writer.accountId, added_by_name: writer.name };
	return insertRow(supabase, breachTables.corrections, row);
}

export function keepDecision(supabase: SupabaseClient, organisationId: string, breachId: string, decision: DecisionDraft, writer: BreachWriter): Promise<string> {
	const row = { organisation_id: organisationId, breach_id: breachId, decision: decision.decision, reason: decision.reason, told_ico_at: decision.toldIcoAt, decided_by_account_id: writer.accountId, decided_by_name: writer.name };
	return insertRow(supabase, breachTables.decisions, row);
}

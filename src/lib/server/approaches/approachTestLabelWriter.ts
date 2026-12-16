import type { SupabaseClient } from '@supabase/supabase-js';
import { approachTables } from './approachRecord';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { noTestLabel, type ApproachTestLabel } from '$lib/data/approaches/approachTestLabel';

export const testLabelColumns = 'test_round, test_version';

/** One row's round and version, either left off when empty. */
export function parseTestLabel(row: Record<string, unknown>): ApproachTestLabel {
	return { round: (row.test_round ?? null) as number | null, version: (row.test_version ?? null) as string | null };
}

/** The round and version an email carries; none when there is no email yet, or before 0482 has run. */
export async function readTestLabel(supabase: SupabaseClient, approachId: string | null): Promise<ApproachTestLabel> {
	if (approachId === null) return noTestLabel;
	const label = supabase.from(approachTables.approaches).select(testLabelColumns).eq('id', approachId);
	const { data, error } = await label.maybeSingle();
	if (isSchemaNotYetMigrated(error)) return noTestLabel;
	if (error) throw error;
	return data === null ? noTestLabel : parseTestLabel(data);
}

/** Keeps an email's round and version, whether or not it has gone; its wording is untouched, so a line-up stands. */
export async function writeTestLabel(supabase: SupabaseClient, approachId: string, label: ApproachTestLabel): Promise<void> {
	const row = { test_round: label.round, test_version: label.version };
	const { error } = await supabase.from(approachTables.approaches).update(row).eq('id', approachId);
	if (error) throw error;
}

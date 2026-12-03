import type { SupabaseClient } from '@supabase/supabase-js';
import type { ExitStep } from '$lib/data/serviceEnding/exitSteps';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { exitStepColumns, exitStepTable, parseExitStepRow, type ExitStepRow } from './exitStepRecord';

/** Every step taken for these confirmations, the earliest first; none while the migration has not run. */
export async function readExitStepsOf(service: SupabaseClient, confirmationIds: string[]): Promise<ExitStep[]> {
	if (confirmationIds.length === 0) return [];
	const query = service.from(exitStepTable).select(exitStepColumns).in('confirmation_id', confirmationIds);
	const { data, error } = await query.order('done_at', { ascending: true });
	if (isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return ((data ?? []) as ExitStepRow[]).map(parseExitStepRow);
}

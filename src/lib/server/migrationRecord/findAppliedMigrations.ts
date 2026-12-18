import { appliedMigrationColumns, fromAppliedMigrationRow, type AppliedMigration } from './appliedMigrationRecord';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Every file on the record of applied migrations, by name. */
export async function findAppliedMigrations(supabase: SupabaseClient): Promise<AppliedMigration[]> {
	const { data, error } = await supabase
		.from('applied_migrations')
		.select(appliedMigrationColumns)
		.order('file_name', { ascending: true });
	if (error !== null) throw error;
	return data.map(fromAppliedMigrationRow);
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { payAccountColumns, payAccountNames, type PayAccounts } from '$lib/data/staff/payBooks/payAccounts';
import { payBooksTables } from './payBooksStorage';

const columnList = Object.values(payAccountColumns).join(', ');

/** The ledger accounts staff pay posts to, as last chosen; null until a director has chosen them. */
export async function findPayAccounts(supabase: SupabaseClient, organisationId: string): Promise<PayAccounts | null> {
	const { data, error } = await supabase
		.from(payBooksTables.accounts)
		.select(columnList)
		.eq('organisation_id', organisationId)
		.order('chosen_at', { ascending: false })
		.limit(1)
		.maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	if (data === null) return null;
	const row = data as unknown as Record<string, unknown>;
	return Object.fromEntries(payAccountNames.map((name) => [name, String(row[payAccountColumns[name]])])) as PayAccounts;
}

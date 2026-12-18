import type { SupabaseClient } from '@supabase/supabase-js';
import type { AccountClosureConfirmation } from '$lib/data/accountClosure/accountClosureConfirmation';
import { accountClosureColumns, accountClosureTable, parseAccountClosureRow, type AccountClosureRow } from './accountClosureRecord';

/** The organisation's sent log of account closure confirmations, the latest first; none while the migration has not run. */
export async function readAccountClosuresOf(service: SupabaseClient, organisationId: string): Promise<AccountClosureConfirmation[]> {
	const query = service.from(accountClosureTable).select(accountClosureColumns).eq('organisation_id', organisationId);
	const { data, error } = await query.order('recorded_at', { ascending: false });
	if (error !== null) throw error;
	return ((data ?? []) as unknown as AccountClosureRow[]).map(parseAccountClosureRow);
}

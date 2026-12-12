import { isUuid } from '$lib/data/isUuid';
import { outOfDateEntries } from '$lib/data/renewalsRegister/renewalStanding';
import { findRenewalEntries } from './keptRenewalEntries';
import { keepEntriesCleared } from './keptRenewals';
import type { RegisterKeeper } from './saveRenewalEntry';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The most rows cleared in one pass. */
export const mostEntriesCleared = 200;

/** Clears the rows given from the register in one pass, each one out of date today; a row that is not is refused by name, and nothing is cleared. */
export async function clearOutOfDateEntries(supabase: SupabaseClient, keeper: RegisterKeeper, entryIds: string[], today: string): Promise<number | string> {
	if (entryIds.length === 0 || entryIds.length > mostEntriesCleared) return `entryIds lists between 1 and ${mostEntriesCleared} rows to clear.`;
	if (!entryIds.every(isUuid)) return 'entryIds lists row ids, as list_out_of_date_renewals gives them.';
	const entries = await findRenewalEntries(supabase, keeper.organisationId);
	const clearable = new Set(outOfDateEntries(entries, today).map((entry) => entry.id));
	const notOutOfDate = entryIds.filter((entryId) => !clearable.has(entryId));
	if (notOutOfDate.length > 0) return `Not out of date today, so not cleared: ${notOutOfDate.join(', ')}. Nothing was cleared.`;
	await keepEntriesCleared(supabase, keeper.organisationId, entryIds, keeper.accountId);
	return entryIds.length;
}

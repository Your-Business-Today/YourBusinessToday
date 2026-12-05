import type { SupabaseClient } from '@supabase/supabase-js';
import { foundRecordsOf, type FoundRecord, type FoundRow } from '$lib/data/salesSearch/salesSearch';
import { normaliseCompanyNumber } from '$lib/data/prospectRules';

/** Every lead, client, Pipeline firm and person the words find, as the person asking may see them. */
export async function findSalesRecords(supabase: SupabaseClient, words: string): Promise<FoundRecord[]> {
	const { data, error } = await supabase.rpc('find_sales_records', { search_words: words, search_number: normaliseCompanyNumber(words) });
	if (error) throw error;
	return foundRecordsOf((data as Record<string, unknown>[]).map(parseFoundRow));
}

function parseFoundRow(row: Record<string, unknown>): FoundRow {
	return { kind: row.kind as string, recordId: row.record_id as string, name: row.name as string, detail: (row.detail ?? '') as string };
}

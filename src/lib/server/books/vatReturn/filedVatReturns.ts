import type { SupabaseClient } from '@supabase/supabase-js';
import type { VatReturnBoxes } from '$lib/data/books/vatReturn/vatReturnBoxes';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { fromFiledVatReturnRow, type FiledVatReturnRow } from './filedVatReturnRow';

/** A VAT return marked filed: its period, its nine boxes as they stood, and who marked it filed and when. */
export type FiledVatReturn = {
	id: string;
	periodStart: string;
	periodEnd: string;
	boxes: VatReturnBoxes;
	filedByAccountId: string | null;
	filedAt: string;
};

/** Every return the organisation has marked filed, latest period first; none before the table's migration has run. */
export async function findFiledVatReturns(supabase: SupabaseClient, organisationId: string): Promise<FiledVatReturn[]> {
	const { data, error } = await supabase
		.from('books_vat_returns')
		.select('*')
		.eq('organisation_id', organisationId)
		.order('period_start', { ascending: false });
	if (error !== null && isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data as FiledVatReturnRow[]).map(fromFiledVatReturnRow);
}

/** The filed return whose period holds the day, or null when the day is in no filed period. */
export function filedReturnHolding(filedReturns: FiledVatReturn[], day: string): FiledVatReturn | null {
	return filedReturns.find((filed) => filed.periodStart <= day && day <= filed.periodEnd) ?? null;
}

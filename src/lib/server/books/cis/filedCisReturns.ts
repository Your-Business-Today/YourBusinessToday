import type { SupabaseClient } from '@supabase/supabase-js';
import type { FiledCisReturn } from '$lib/data/books/cis/cisReturn';
import type { TaxMonth } from '$lib/data/books/cis/taxMonths';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const cisReturnsTable = 'books_cis_returns';

type FiledRow = {
	tax_month: string;
	subcontractor_count: number;
	gross: number | string;
	materials: number | string;
	deduction: number | string;
	marked_filed_by_name: string;
	marked_filed_at: string;
};

const fromFiledRow = (row: FiledRow): FiledCisReturn => ({
	subcontractorCount: row.subcontractor_count,
	gross: Number(row.gross),
	materials: Number(row.materials),
	deduction: Number(row.deduction),
	markedFiledByName: row.marked_filed_by_name,
	markedFiledAt: row.marked_filed_at
});

/** Each tax month's return marked filed, by its tax month; none before 0452 has run. */
export async function findFiledCisReturns(supabase: SupabaseClient, organisationId: string): Promise<Map<TaxMonth, FiledCisReturn>> {
	const filed = new Map<TaxMonth, FiledCisReturn>();
	const columns = 'tax_month, subcontractor_count, gross, materials, deduction, marked_filed_by_name, marked_filed_at';
	const { data, error } = await supabase.from(cisReturnsTable).select(columns).eq('organisation_id', organisationId);
	if (isSchemaNotYetMigrated(error)) return filed;
	if (error) throw error;
	(data as FiledRow[]).forEach((row) => filed.set(row.tax_month, fromFiledRow(row)));
	return filed;
}

/** Keeps a tax month's return as marked filed, with its totals as they stood and who marked it. */
export async function keepFiledCisReturn(
	supabase: SupabaseClient,
	organisationId: string,
	taxMonth: TaxMonth,
	filed: FiledCisReturn & { markedFiledBy: string }
): Promise<void> {
	const row = {
		organisation_id: organisationId,
		tax_month: taxMonth,
		subcontractor_count: filed.subcontractorCount,
		gross: filed.gross,
		materials: filed.materials,
		deduction: filed.deduction,
		marked_filed_by: filed.markedFiledBy,
		marked_filed_by_name: filed.markedFiledByName,
		marked_filed_at: filed.markedFiledAt
	};
	const { error } = await supabase.from(cisReturnsTable).insert(row);
	if (error) throw error;
}

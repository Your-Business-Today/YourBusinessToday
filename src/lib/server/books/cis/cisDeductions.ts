import type { SupabaseClient } from '@supabase/supabase-js';
import type { CisDeduction } from '$lib/data/books/cis/cisDeduction';
import type { CisDeductionStatus } from '$lib/data/books/cis/cisRegistrationRules';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';

export const cisDeductionsTable = 'books_cis_deductions';

/** A bill's deduction with the bill and subcontractor it belongs to. */
export type KeptCisDeduction = CisDeduction & { expenseId: string; supplierId: string };

type DeductionRow = {
	expense_id: string;
	supplier_id: string;
	labour: number | string;
	materials: number | string;
	deduction_status: CisDeductionStatus;
	deduction_rate: number | string;
	deduction: number | string;
};

const deductionColumns = 'expense_id, supplier_id, labour, materials, deduction_status, deduction_rate, deduction';

const fromDeductionRow = (row: DeductionRow): KeptCisDeduction => ({
	expenseId: row.expense_id,
	supplierId: row.supplier_id,
	labour: Number(row.labour),
	materials: Number(row.materials),
	deductionStatus: row.deduction_status,
	deductionRate: Number(row.deduction_rate),
	deduction: Number(row.deduction)
});

/** Every deduction the organisation's books keep; none before 0451 has run. */
export async function findCisDeductions(supabase: SupabaseClient, organisationId: string): Promise<KeptCisDeduction[]> {
	const { data, error } = await supabase.from(cisDeductionsTable).select(deductionColumns).eq('organisation_id', organisationId);
	if (isSchemaNotYetMigrated(error)) return [];
	if (error) throw error;
	return (data as DeductionRow[]).map(fromDeductionRow);
}

/** The deduction kept on one bill, or null when none is; none before 0451 has run. */
export async function findCisDeduction(supabase: SupabaseClient, organisationId: string, expenseId: string): Promise<KeptCisDeduction | null> {
	const query = supabase.from(cisDeductionsTable).select(deductionColumns).eq('organisation_id', organisationId);
	const { data, error } = await query.eq('expense_id', expenseId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	return data === null ? null : fromDeductionRow(data as DeductionRow);
}

/** Keeps the deduction on a bill, in place of any kept before. */
export async function keepCisDeduction(supabase: SupabaseClient, organisationId: string, kept: KeptCisDeduction): Promise<void> {
	const row = {
		expense_id: kept.expenseId,
		organisation_id: organisationId,
		supplier_id: kept.supplierId,
		labour: kept.labour,
		materials: kept.materials,
		deduction_status: kept.deductionStatus,
		deduction_rate: kept.deductionRate,
		deduction: kept.deduction,
		kept_at: new Date().toISOString()
	};
	const { error } = await supabase.from(cisDeductionsTable).upsert(row, { onConflict: 'expense_id' });
	if (error) throw error;
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { taxMonthOf } from '$lib/data/books/cis/taxMonths';
import { findCisDeduction } from './cisDeductions';
import { filedMonthRefusal } from './cisReturns';

const noDeduction = 0;

/** Why a bill cannot be paid on the day: it has CIS taken and the day falls in a tax month whose return is marked filed. */
export async function cisPaymentLockRefusal(supabase: SupabaseClient, organisationId: string, expenseId: string, paidOn: string): Promise<string | null> {
	const deduction = await findCisDeduction(supabase, organisationId, expenseId);
	const isCisTaken = (deduction?.deduction ?? noDeduction) > noDeduction;
	if (!isCisTaken) return null;
	return filedMonthRefusal(supabase, organisationId, taxMonthOf(paidOn));
}

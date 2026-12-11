import type { SupabaseClient } from '@supabase/supabase-js';
import { hasBillDetails, readBillDetails } from '$lib/data/books/suppliers/billInput';
import type { BillDetails } from '$lib/data/books/suppliers/supplierRegister';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { keepBill } from './bills';

/** The bill details given with a cost, checked before anything is posted, or none when the person gave none. */
export function readBillGiven(input: Record<string, unknown>): BillDetails | null {
	if (!hasBillDetails(input)) return null;
	const bill = readBillDetails(input);
	refuseWhen(typeof bill === 'string' ? bill : null);
	return bill as BillDetails;
}

/** Keeps the bill details with the cost just recorded, when any were given. */
export async function keepBillGiven(supabase: SupabaseClient, organisationId: string, expenseId: string, bill: BillDetails | null): Promise<void> {
	if (bill === null) return;
	await keepBill(supabase, organisationId, expenseId, bill);
}

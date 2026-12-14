import type { SupabaseClient } from '@supabase/supabase-js';
import { validateVatPeriod, type VatPeriod } from '$lib/data/books/vatReturn/vatPeriod';
import { vatReturnBoxesOf, type VatReturnBoxes } from '$lib/data/books/vatReturn/vatReturnBoxes';
import { BooksRefusal } from '../booksRefusal';
import { findVatEntries } from './vatEntries';
import { findFiledVatReturns, type FiledVatReturn } from './filedVatReturns';

/** A period's nine boxes as the ledger stands, and the filed return for exactly that period, when there is one. */
export type VatReturnReading = { period: VatPeriod; boxes: VatReturnBoxes; filed: FiledVatReturn | null };

/** The period as given, or a refusal naming the field and the limit. */
export function checkedVatPeriod(start: unknown, end: unknown): VatPeriod {
	const period = validateVatPeriod(start, end);
	if (typeof period === 'string') throw new BooksRefusal(period);
	return period;
}

/** The period's boxes worked from the ledger; a filed period's ledger cannot change, so they match what was filed. */
export async function readVatReturn(supabase: SupabaseClient, organisationId: string, start: unknown, end: unknown): Promise<VatReturnReading> {
	const period = checkedVatPeriod(start, end);
	const entries = await findVatEntries(supabase, organisationId, period);
	const filedReturns = await findFiledVatReturns(supabase, organisationId);
	const filed = filedReturns.find((held) => held.periodStart === period.start && held.periodEnd === period.end) ?? null;
	return { period, boxes: vatReturnBoxesOf(entries), filed };
}

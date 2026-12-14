import type { SupabaseClient } from '@supabase/supabase-js';
import { vatPeriodFilingRefusal } from '$lib/data/books/vatReturn/vatPeriod';
import { refuseWhen } from '../booksRefusal';
import { runBooksStep } from '../booksStep';
import { boxColumnsOf } from './filedVatReturnRow';
import { findFiledVatReturns } from './filedVatReturns';
import { readVatReturn, type VatReturnReading } from './vatReturnReading';

/** Who marks the return filed: the person's account. */
export type VatFiler = { accountId: string };

/**
 * Keeps the period's nine boxes as they stand and locks the period, so nothing dated in it can be posted, changed or
 * deleted again. Only a period that has ended and overlaps no filed return is marked; sending it to HMRC is not done here.
 */
export async function markVatReturnFiled(
	supabase: SupabaseClient,
	organisationId: string,
	period: { start: unknown; end: unknown },
	filer: VatFiler,
	today: string
): Promise<VatReturnReading> {
	const reading = await readVatReturn(supabase, organisationId, period.start, period.end);
	refuseWhen(vatPeriodFilingRefusal(reading.period, today));
	const id = crypto.randomUUID();
	const filed = { id, period_start: reading.period.start, period_end: reading.period.end, ...boxColumnsOf(reading.boxes), filed_by_account_id: filer.accountId };
	await runBooksStep(supabase, {
		name: 'file_books_vat_return',
		inputs: { target_organisation_id: organisationId, filed },
		hasHappened: async () => (await findFiledVatReturns(supabase, organisationId)).some((held) => held.id === id),
		move: `the VAT return for ${reading.period.start} to ${reading.period.end} was marked filed`,
		whereItStands: 'The VAT returns list shows which periods are filed'
	});
	return readVatReturn(supabase, organisationId, period.start, period.end);
}

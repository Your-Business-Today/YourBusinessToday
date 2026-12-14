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
	const { period: checked, boxes } = await readVatReturn(supabase, organisationId, period.start, period.end);
	refuseWhen(vatPeriodFilingRefusal(checked, today));
	const id = crypto.randomUUID();
	const filed = { id, period_start: checked.start, period_end: checked.end, ...boxColumnsOf(boxes), filed_by_account_id: filer.accountId };
	await runBooksStep(supabase, {
		name: 'file_books_vat_return',
		inputs: { target_organisation_id: organisationId, filed },
		hasHappened: async () => isFiled(supabase, organisationId, id),
		move: `the VAT return for ${checked.start} to ${checked.end} was marked filed`,
		whereItStands: 'The VAT returns list shows which periods are filed'
	});
	return readVatReturn(supabase, organisationId, period.start, period.end);
}

async function isFiled(supabase: SupabaseClient, organisationId: string, id: string): Promise<boolean> {
	const filedReturns = await findFiledVatReturns(supabase, organisationId);
	return filedReturns.some((held) => held.id === id);
}

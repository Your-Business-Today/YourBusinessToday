import type { SupabaseClient } from '@supabase/supabase-js';
import type { AskedPeriod } from '$lib/data/books/page/booksPeriodQuery';
import { lastEndedQuarter, vatPeriodFilingRefusal, type VatPeriod } from '$lib/data/books/vatReturn/vatPeriod';
import { vatBoxLinesOf, vatNetWords, type VatBoxLine } from '$lib/data/books/vatReturn/vatBoxLines';
import type { ListedVatReturn } from '$lib/data/books/vatReturn/listedVatReturn';
import { receiptWordsOf } from '$lib/data/books/hmrc/vatSubmission';
import { BooksRefusal } from '../booksRefusal';
import { findVatReceipts } from '../hmrc/vatSubmissions';
import { findFiledVatReturns } from './filedVatReturns';
import { readVatReturn } from './vatReturnReading';

/** What the VAT returns page shows: the period asked for, its boxes or why they cannot be read, whether it can be marked filed, and every filed return. */
export type VatReturnOnPage = {
	period: VatPeriod;
	boxLines: VatBoxLine[];
	filedAt: string | null;
	canMarkFiled: boolean;
	refusal: string | null;
	filedReturns: ListedVatReturn[];
};

/** The period asked for, or the last quarter that has ended when none is, with its boxes as the ledger stands. */
export async function readVatReturnOnPage(supabase: SupabaseClient, organisationId: string, asked: AskedPeriod, today: string): Promise<VatReturnOnPage> {
	const fallback = lastEndedQuarter(today);
	const period = { start: asked.periodStart ?? fallback.start, end: asked.periodEnd ?? fallback.end };
	const receipts = await findVatReceipts(supabase, organisationId);
	const filedReturns = (await findFiledVatReturns(supabase, organisationId)).map((filed) => ({
		id: filed.id,
		period: `${filed.periodStart} to ${filed.periodEnd}`,
		net: vatNetWords(filed.boxes),
		filedAt: filed.filedAt,
		withHmrc: receiptWordsOf(receipts.get(filed.id) ?? null)
	}));
	const shown = { period, boxLines: [], filedAt: null, canMarkFiled: false, refusal: null, filedReturns };
	try {
		const reading = await readVatReturn(supabase, organisationId, period.start, period.end);
		const { filed } = reading;
		const filedAt = filed?.filedAt ?? null;
		const canMarkFiled = filedAt === null && vatPeriodFilingRefusal(reading.period, today) === null;
		return { ...shown, boxLines: vatBoxLinesOf(reading.boxes), filedAt, canMarkFiled };
	} catch (failure) {
		if (!(failure instanceof BooksRefusal)) throw failure;
		return { ...shown, refusal: failure.message };
	}
}

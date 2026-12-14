import type { SupabaseClient } from '@supabase/supabase-js';
import type { JournalKind } from '$lib/data/books/journalKinds';
import { vatReturnKinds, type VatEntry } from '$lib/data/books/vatReturn/vatEntry';
import type { VatPeriod } from '$lib/data/books/vatReturn/vatPeriod';
import { readEveryPage } from '../everyPage';
import { fromLedgerEntryRow, type LedgerEntryRow } from '../ledgerEntries';

type VatEntryRow = LedgerEntryRow & { books_journals: { journal_date: string; kind: JournalKind } };

const vatEntryColumns =
	'id, account_id, cost_centre_id, debit, credit, books_journals!inner(journal_date, kind), books_ledger_accounts!inner(code, name, account_type)';

/** Every line the period's sales and purchases posted, with its journal's date and kind and its account. */
export async function findVatEntries(supabase: SupabaseClient, organisationId: string, period: VatPeriod): Promise<VatEntry[]> {
	return readEveryPage((pageStart, pageEnd) => findVatEntriesPage(supabase, organisationId, period, pageStart, pageEnd));
}

async function findVatEntriesPage(
	supabase: SupabaseClient,
	organisationId: string,
	period: VatPeriod,
	pageStart: number,
	pageEnd: number
): Promise<VatEntry[]> {
	const { data, error } = await supabase
		.from('books_journal_lines')
		.select(vatEntryColumns)
		.eq('organisation_id', organisationId)
		.gte('books_journals.journal_date', period.start)
		.lte('books_journals.journal_date', period.end)
		.in('books_journals.kind', [...vatReturnKinds])
		.order('id')
		.range(pageStart, pageEnd);
	if (error !== null) throw error;
	return (data as unknown as VatEntryRow[]).map(fromVatEntryRow);
}

function fromVatEntryRow(row: VatEntryRow): VatEntry {
	const journal = row.books_journals;
	return { ...fromLedgerEntryRow(row), journalKind: journal.kind };
}

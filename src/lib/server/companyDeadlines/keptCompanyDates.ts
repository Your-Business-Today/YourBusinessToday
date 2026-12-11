import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { companyDatesTable, readingOfRow, rowOfDates } from './companyDatesRow';
import type { CompanyDatesReading, CompanyStatutoryDates } from '$lib/data/companyDeadlines/companyStatutoryDates';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The dates last read for the organisation, or null before the first read or before migration 0337 has run. */
export async function findKeptCompanyDates(supabase: SupabaseClient, organisationId: string): Promise<CompanyDatesReading | null> {
	const { data, error } = await supabase.from(companyDatesTable).select('*').eq('organisation_id', organisationId).maybeSingle();
	if (isSchemaNotYetMigrated(error)) return null;
	if (error) throw error;
	return data === null ? null : readingOfRow(data);
}

/** Whether the kept dates were read for this company number, and not one the organisation had before. */
export function isReadingOf(reading: CompanyDatesReading, companyNumber: string): boolean {
	const { dates } = reading;
	return dates.companyNumber === companyNumber;
}

export async function keepCompanyDates(supabase: SupabaseClient, organisationId: string, dates: CompanyStatutoryDates): Promise<CompanyDatesReading> {
	const row = rowOfDates(organisationId, dates, new Date().toISOString());
	const { data, error } = await supabase.from(companyDatesTable).upsert(row).select('*').single();
	if (error) throw error;
	return readingOfRow(data);
}

/** A failed read: why, with the dates read before kept only when they are still this company's, so an old date is never taken for a fresh one. */
export type ReadRefusal = { companyNumber: string; refusal: string; keepsEarlierDates: boolean };

export async function keepReadRefusal(supabase: SupabaseClient, organisationId: string, failure: ReadRefusal): Promise<void> {
	const marks = { organisation_id: organisationId, company_number: failure.companyNumber, read_at: new Date().toISOString(), read_refusal: failure.refusal };
	const blanked = { ...rowOfDates(organisationId, blankDates(failure.companyNumber), marks.read_at), ...marks };
	const row = failure.keepsEarlierDates ? marks : blanked;
	const { error } = await supabase.from(companyDatesTable).upsert(row);
	if (error) throw error;
}

function blankDates(companyNumber: string): CompanyStatutoryDates {
	return {
		companyNumber,
		accountsNextDueOn: null,
		accountsNextMadeUpTo: null,
		lastAccountsMadeUpTo: null,
		isAccountsOverdue: false,
		confirmationNextDueOn: null,
		confirmationNextMadeUpTo: null,
		isConfirmationOverdue: false
	};
}

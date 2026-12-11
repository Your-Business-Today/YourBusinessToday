import { companyDeadlines } from '$lib/data/companyDeadlines/companyDeadlines';
import { findKeptCompanyDates, isReadingOf } from './keptCompanyDates';
import { refreshCompanyDates, registeredNumberOf, type DatedOrganisation } from './refreshCompanyDates';
import type { CompanyDeadlinesView } from '$lib/data/companyDeadlines/companyDeadlinesView';
import type { CompanyDatesReading } from '$lib/data/companyDeadlines/companyStatutoryDates';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The kept dates' deadlines, read from Companies House first when nothing is kept for the company number the organisation now has. */
export async function readDeadlinesOfOrganisation(supabase: SupabaseClient, organisation: DatedOrganisation, today: string): Promise<CompanyDeadlinesView> {
	const kept = await findKeptCompanyDates(supabase, organisation.id);
	const isKeptForThisCompany = kept !== null && isReadingOf(kept, registeredNumberOf(organisation));
	if (isKeptForThisCompany) return viewOf(kept, today, kept.readRefusal);
	const refreshed = await refreshCompanyDates(supabase, organisation);
	if (typeof refreshed !== 'string') return viewOf(refreshed, today, '');
	return { deadlines: [], readAt: null, notice: refreshed };
}

export function viewOf(reading: CompanyDatesReading, today: string, notice: string): CompanyDeadlinesView {
	return { deadlines: companyDeadlines(reading.dates, today), readAt: reading.readAt, notice };
}

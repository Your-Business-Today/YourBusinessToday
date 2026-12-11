import { companyDeadlines } from '$lib/data/companyDeadlines/companyDeadlines';
import { findKeptCompanyDates, isReadingOf } from './keptCompanyDates';
import { refreshCompanyDates, registeredNumberOf, type DatedOrganisation } from './refreshCompanyDates';
import type { CompanyDeadline } from '$lib/data/companyDeadlines/companyDeadline';
import type { CompanyDatesReading } from '$lib/data/companyDeadlines/companyStatutoryDates';
import type { SupabaseClient } from '@supabase/supabase-js';

/** The deadlines the company's Companies House dates give, when they were read, and why not when they could not be. */
export type RegisterDeadlines = { deadlines: CompanyDeadline[]; readAt: string | null; notice: string };

/** The kept dates' deadlines, read from Companies House first when nothing is kept for the company number the organisation now has. */
export async function readRegisterDeadlines(supabase: SupabaseClient, organisation: DatedOrganisation, today: string): Promise<RegisterDeadlines> {
	const kept = await findKeptCompanyDates(supabase, organisation.id);
	const isKeptForThisCompany = kept !== null && isReadingOf(kept, registeredNumberOf(organisation));
	if (isKeptForThisCompany) return deadlinesOfReading(kept, today, kept.readRefusal);
	const refreshed = await refreshCompanyDates(supabase, organisation);
	if (typeof refreshed !== 'string') return deadlinesOfReading(refreshed, today, '');
	return { deadlines: [], readAt: null, notice: refreshed };
}

function deadlinesOfReading(reading: CompanyDatesReading, today: string, notice: string): RegisterDeadlines {
	return { deadlines: companyDeadlines(reading.dates, today), readAt: reading.readAt, notice };
}

import { taxRegistrationDeadlines } from '$lib/data/companyDeadlines/taxRegistrationDeadlines';
import { findTaxRegistrations } from './keptTaxRegistrations';
import { readRegisterDeadlines } from './readRegisterDeadlines';
import type { CompanyDeadline } from '$lib/data/companyDeadlines/companyDeadline';
import type { CompanyDeadlinesView } from '$lib/data/companyDeadlines/companyDeadlinesView';
import type { DatedOrganisation } from './refreshCompanyDates';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Every deadline of the organisation, soonest first: its Companies House dates and those that follow from its tax registrations. */
export async function readDeadlinesOfOrganisation(supabase: SupabaseClient, organisation: DatedOrganisation, today: string): Promise<CompanyDeadlinesView> {
	const [register, registrations] = await Promise.all([
		readRegisterDeadlines(supabase, organisation, today),
		findTaxRegistrations(supabase, organisation.id)
	]);
	const deadlines = [...register.deadlines, ...taxRegistrationDeadlines(registrations, today)].sort(bySoonest);
	return { ...register, deadlines, registrations };
}

function bySoonest(earlier: CompanyDeadline, later: CompanyDeadline): number {
	return earlier.dueOn.localeCompare(later.dueOn);
}

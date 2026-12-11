import { taxRegistrationDeadlines } from '$lib/data/companyDeadlines/taxRegistrationDeadlines';
import { withMarks } from '$lib/data/companyDeadlines/deadlineMarks';
import { findDeadlineMarks } from './keptDeadlineMarks';
import { findTaxRegistrations } from './keptTaxRegistrations';
import { readRegisterDeadlines } from './readRegisterDeadlines';
import type { CompanyDeadline } from '$lib/data/companyDeadlines/companyDeadline';
import type { CompanyDeadlinesView } from '$lib/data/companyDeadlines/companyDeadlinesView';
import type { DatedOrganisation } from './refreshCompanyDates';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Every deadline of the organisation, soonest first: its Companies House dates and those that follow from its tax registrations. */
export async function readDeadlinesOfOrganisation(supabase: SupabaseClient, organisation: DatedOrganisation, today: string): Promise<CompanyDeadlinesView> {
	const [register, registrations, marks] = await Promise.all([
		readRegisterDeadlines(supabase, organisation, today),
		findTaxRegistrations(supabase, organisation.id),
		findDeadlineMarks(supabase, organisation.id)
	]);
	const worked = [...register.deadlines, ...taxRegistrationDeadlines(registrations, today)].sort(bySoonest);
	const deadlines = withMarks(worked, marks);
	return { ...register, deadlines, registrations };
}

function bySoonest(earlier: CompanyDeadline, later: CompanyDeadline): number {
	return earlier.dueOn.localeCompare(later.dueOn);
}

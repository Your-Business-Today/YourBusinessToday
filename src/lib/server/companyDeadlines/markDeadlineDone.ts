import { isMarkOf } from '$lib/data/companyDeadlines/deadlineMarks';
import { validateMarkedDeadline } from '$lib/data/companyDeadlines/validateMarkedDeadline';
import { keepDeadlineDone } from './keptDeadlineMarks';
import { readDeadlinesOfOrganisation } from './readDeadlinesOfOrganisation';
import type { CompanyDeadline } from '$lib/data/companyDeadlines/companyDeadline';
import type { DatedOrganisation } from './refreshCompanyDates';
import type { SupabaseClient } from '@supabase/supabase-js';

export const unknownDeadline = 'No deadline of this organisation has that key on that day. read_company_deadlines lists each with its key and day.';

/** The person who marks a deadline done, on the day they do it. */
export type DeadlineMarker = { accountId: string; today: string };

/** Marks one of the organisation's deadlines done, so it stops warning; a deadline it does not have is refused. */
export async function markDeadlineDone(supabase: SupabaseClient, organisation: DatedOrganisation, marker: DeadlineMarker, input: Record<string, unknown>): Promise<CompanyDeadline | string> {
	const marked = validateMarkedDeadline(input);
	if (typeof marked === 'string') return marked;
	const { deadlines } = await readDeadlinesOfOrganisation(supabase, organisation, marker.today);
	const deadline = deadlines.find((candidate) => isMarkOf(marked, candidate));
	if (deadline === undefined) return unknownDeadline;
	await keepDeadlineDone(supabase, organisation.id, marked, marker.accountId);
	return { ...deadline, isDone: true };
}

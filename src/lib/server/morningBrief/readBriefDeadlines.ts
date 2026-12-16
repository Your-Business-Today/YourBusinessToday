import type { SupabaseClient } from '@supabase/supabase-js';
import { isDueSoon } from '$lib/data/companyDeadlines/deadlineMarks';
import { entriesDueSoon } from '$lib/data/renewalsRegister/renewalStanding';
import type { BriefDeadlines } from '$lib/data/morningBrief/morningBrief';
import { readDeadlinesOfOrganisation } from '$lib/server/companyDeadlines/readDeadlinesOfOrganisation';
import { readRenewalsRegister } from '$lib/server/renewalsRegister/readRenewalsRegister';
import type { DatedOrganisation } from '$lib/server/companyDeadlines/refreshCompanyDates';

/** The deadlines due soon and the renewals expiring soon, by the same rules the Deadlines page lists them. */
export async function readBriefDeadlines(supabase: SupabaseClient, organisation: DatedOrganisation, today: string): Promise<BriefDeadlines> {
	const [view, register] = await Promise.all([readDeadlinesOfOrganisation(supabase, organisation, today), readRenewalsRegister(supabase, organisation.id, today)]);
	const deadlines = view.deadlines.filter((deadline) => isDueSoon(deadline, today));
	return { deadlines, renewals: entriesDueSoon(register.rows, today) };
}

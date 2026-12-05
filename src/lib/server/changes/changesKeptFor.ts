import type { SupabaseClient } from '@supabase/supabase-js';
import { areaEventKinds } from '$lib/data/areaEventKind';
import { companyChangesOf } from '$lib/data/changes/companyChanges';
import { listEventsForCompany } from '$lib/server/areaEvents/listEventsForCompany';
import { listFilingsForCompany } from '$lib/server/register/listFilingsForCompany';
import type { RecordedChange } from '$lib/data/changes/recordedChange';

/** What is kept about one company, newest first: its filings and the changes of its warning flags. */
export async function changesKeptFor(supabase: SupabaseClient, companyNumber: string): Promise<RecordedChange[]> {
	const [filings, events] = await Promise.all([listFilingsForCompany(supabase, companyNumber), listEventsForCompany(supabase, companyNumber)]);
	const standingChanges = events.filter((event) => event.kind === areaEventKinds.indicatorChanged);
	return companyChangesOf(filings, standingChanges);
}

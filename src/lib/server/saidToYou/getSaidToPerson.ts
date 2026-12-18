import { accountNameLookup } from '$lib/data/accountNames';
import { daysAgo } from '$lib/data/days';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { parseSaidLine, saidToYouBySubject, type SaidLine, type SaidToYou } from './saidToYouRecord';
import { saidToYouLookBackDays } from '$lib/data/saidToYou';
import type { OwingPerson } from '$lib/server/owed/owingPerson';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Whose words are read, on which projects, and whether staff-only messages count. */
export type SaidReading = { person: OwingPerson; projectIds: string[]; isStaff: boolean };

/**
 * Everything said to a person on these projects that they have not yet seen or answered, one entry for
 * each goal or task, newest first, across all their logins.
 */
export async function getSaidToPerson(supabase: SupabaseClient, reading: SaidReading, now: Date = new Date()): Promise<SaidToYou[]> {
	const { person, projectIds, isStaff } = reading;
	if (projectIds.length === 0) return [];
	const { data, error } = await supabase.rpc('said_to_person', {
		person_ids: person.accountIds,
		title_name: person.titleName,
		since: daysAgo(saidToYouLookBackDays, now.getTime()),
		project_ids: projectIds,
		include_internal: isStaff
	});
	if (error !== null) throw error;
	const lines = ((data ?? []) as Record<string, unknown>[]).map(parseSaidLine).filter((line): line is SaidLine => line !== null);
	return withAuthorNames(supabase, saidToYouBySubject(lines));
}

async function withAuthorNames(supabase: SupabaseClient, said: SaidToYou[]): Promise<SaidToYou[]> {
	const authorIds = said.flatMap((entry) => entry.authorAccountId ?? []);
	const nameOf = accountNameLookup(await getAccountsById(supabase, authorIds));
	return said.map((entry) => ({ ...entry, authorName: entry.authorAccountId === null ? '' : nameOf(entry.authorAccountId) }));
}

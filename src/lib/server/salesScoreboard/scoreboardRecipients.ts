import type { SupabaseClient } from '@supabase/supabase-js';
import { sittingDirectors } from '$lib/data/boardroomDirector';
import { getAccountsById } from '$lib/server/accounts/getAccountsById';
import { getDirectorsOfOrganisation } from '$lib/server/boardroom/getDirectorsOfOrganisation';

/** The email address of every director sitting on YBT's own board who has an account; none until the board is named. */
export async function readScoreboardRecipients(supabase: SupabaseClient, organisationId: string | null): Promise<string[]> {
	if (organisationId === null) return [];
	const directors = sittingDirectors(await getDirectorsOfOrganisation(supabase, organisationId));
	const accountIds = directors.flatMap((director) => (director.accountId === null ? [] : [director.accountId]));
	const accounts = await getAccountsById(supabase, accountIds);
	return accounts.map((account) => account.email);
}

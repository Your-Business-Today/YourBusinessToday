import type { SupabaseClient } from '@supabase/supabase-js';
import { sittingSeatOf } from '$lib/data/boardroomDirector';
import { getDirectorsOfOrganisation } from './getDirectorsOfOrganisation';

/** One person on one organisation's board, or not: the pair the director rule is asked about. */
export type BoardSeatHolder = { organisationId: string; accountId: string };

/** Whether the person sits on the organisation's board today, named to it with their account and not stood down. */
export async function isSittingDirector(supabase: SupabaseClient, holder: BoardSeatHolder): Promise<boolean> {
	const directors = await getDirectorsOfOrganisation(supabase, holder.organisationId);
	return sittingSeatOf(directors, holder.accountId) !== null;
}

import { isWaitingOnMigration } from '$lib/server/schema/migrationWaits';
import type { SupabaseClient } from '@supabase/supabase-js';

/** Whether the person's second step is a code emailed to them. Read on every signed-in request, so it answers no until 0395 has run, counting the wait. */
export async function hasEmailedSecondStep(supabase: SupabaseClient, accountId: string): Promise<boolean> {
	const { data, error } = await supabase
		.from('emailed_second_steps')
		.select('account_id')
		.eq('account_id', accountId)
		.maybeSingle();
	if (await isWaitingOnMigration(error, 'hasEmailedSecondStep')) return false;
	if (error) throw error;
	return data !== null;
}

/** Whether this sign-in session has given its emailed code. */
export async function hasSessionPassedByEmail(supabase: SupabaseClient, sessionId: string | null): Promise<boolean> {
	if (sessionId === null) return false;
	const { data, error } = await supabase
		.from('emailed_second_step_passes')
		.select('session_id')
		.eq('session_id', sessionId)
		.maybeSingle();
	if (await isWaitingOnMigration(error, 'hasSessionPassedByEmail')) return false;
	if (error) throw error;
	return data !== null;
}

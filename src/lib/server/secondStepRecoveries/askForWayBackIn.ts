import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

const alreadyAsked = '23505';

/** Asks an administrator for a way back in for someone who has lost their second step; asking twice keeps the one ask. */
export async function askForWayBackIn(accountId: string, accountEmail: string): Promise<void> {
	const { error } = await supabaseServiceClient()
		.from('second_step_recoveries')
		.insert({ account_id: accountId, account_email: accountEmail });
	if (error === null || error.code === alreadyAsked) return;
	throw error;
}

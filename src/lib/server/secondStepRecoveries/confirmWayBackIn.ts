import { removeSecondStep } from '$lib/server/auth/secondStep/removeSecondStep';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

/** The administrator confirming a way back in, as the trail keeps them. */
export type Confirmer = { accountId: string; email: string };

const noSuchAsk = 'No way back in waits with that id. Read the asks first.';
const alreadyConfirmed = 'That way back in was confirmed already.';
const accountGone = 'The account that asked no longer exists, so there is nothing to remove.';

/**
 * Removes the second step of someone who asked for a way back in, once an administrator is sure it is them, and keeps
 * who confirmed it and when. They then sign in with their password, and staff are sent to add a new second step.
 */
export async function confirmWayBackIn(confirmer: Confirmer, wayBackInId: string): Promise<string> {
	const service = supabaseServiceClient();
	const { data: ask, error } = await service
		.from('second_step_recoveries')
		.select('account_id, account_email, confirmed_at')
		.eq('id', wayBackInId)
		.maybeSingle();
	if (error) throw error;
	if (ask === null) return noSuchAsk;
	if (ask.confirmed_at !== null) return alreadyConfirmed;
	if (ask.account_id === null) return accountGone;
	await removeSecondStep(ask.account_id);
	await keepConfirmation(confirmer, wayBackInId);
	return `${ask.account_email}'s second step is removed. They can sign in with their password and add a new one.`;
}

async function keepConfirmation(confirmer: Confirmer, wayBackInId: string): Promise<void> {
	const { error } = await supabaseServiceClient()
		.from('second_step_recoveries')
		.update({ confirmed_by: confirmer.accountId, confirmed_by_email: confirmer.email, confirmed_at: new Date().toISOString() })
		.eq('id', wayBackInId)
		.is('confirmed_at', null);
	if (error) throw error;
}

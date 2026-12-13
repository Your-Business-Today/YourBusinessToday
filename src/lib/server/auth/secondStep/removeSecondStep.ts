import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

/** Takes away every second step a person has: their authenticator apps and their emailed codes. */
export async function removeSecondStep(accountId: string): Promise<void> {
	const service = supabaseServiceClient();
	const { admin } = service.auth;
	const { mfa } = admin;
	const { data } = await mfa.listFactors({ userId: accountId });
	const factors = data?.factors ?? [];
	await Promise.all(factors.map(({ id }) => mfa.deleteFactor({ id, userId: accountId })));
	const { error } = await service.from('emailed_second_steps').delete().eq('account_id', accountId);
	if (error) throw error;
}

/** Makes emailed codes the person's second step, once they have given one sent to their address. */
export async function addEmailedSecondStep(accountId: string): Promise<void> {
	const { error } = await supabaseServiceClient()
		.from('emailed_second_steps')
		.upsert({ account_id: accountId }, { onConflict: 'account_id', ignoreDuplicates: true });
	if (error) throw error;
}

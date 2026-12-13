import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

/** The last code emailed for one sign-in session, as kept. */
export type KeptSecondStepCode = {
	id: string;
	code_hash: string;
	wrong_tries: number;
	expires_at: string;
	used_at: string | null;
	created_at: string;
};

export async function latestCodeFor(accountId: string, sessionId: string): Promise<KeptSecondStepCode | null> {
	const { data, error } = await supabaseServiceClient()
		.from('emailed_second_step_codes')
		.select('id, code_hash, wrong_tries, expires_at, used_at, created_at')
		.eq('account_id', accountId)
		.eq('session_id', sessionId)
		.order('created_at', { ascending: false })
		.limit(1)
		.maybeSingle();
	if (error) throw error;
	return data;
}

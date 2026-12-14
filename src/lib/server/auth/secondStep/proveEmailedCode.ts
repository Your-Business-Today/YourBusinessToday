import { hashOfSecondStepCode } from './secondStepCodes';
import { latestCodeFor, type KeptSecondStepCode } from './latestSecondStepCode';
import { verdictKinds, verdictOnEmailedCode } from './emailedCodeVerdict';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { SecondStepStanding } from './secondStepStanding';

const signInAgain = 'This sign-in cannot take a code. Sign out and sign in again.';
const alreadyUsed = 'That code has already been used. Ask for a new one.';

/** Checks a typed code against the last one emailed for this session; a right one marks the session as proved. */
export async function proveEmailedCode(standing: SecondStepStanding, code: string): Promise<string | null> {
	const { accountId, sessionId } = standing;
	if (accountId === null || sessionId === null) return signInAgain;
	const kept = await latestCodeFor(accountId, sessionId);
	const verdict = verdictOnEmailedCode(kept, hashOfSecondStepCode(sessionId, code), new Date());
	if (verdict.kind === verdictKinds.refused) return verdict.message;
	const keptCode = kept as KeptSecondStepCode;
	if (verdict.kind === verdictKinds.wrong) {
		await countWrongTry(keptCode);
		return verdict.message;
	}
	const isProved = await markSessionProved(keptCode, accountId, sessionId);
	return isProved ? null : alreadyUsed;
}

async function countWrongTry(kept: KeptSecondStepCode): Promise<void> {
	const { error } = await supabaseServiceClient()
		.from('emailed_second_step_codes')
		.update({ wrong_tries: kept.wrong_tries + 1 })
		.eq('id', kept.id)
		.eq('wrong_tries', kept.wrong_tries);
	if (error) throw error;
}

/** Spends the code, once only even when two tries race, then marks the session; false when the code was spent first. */
async function markSessionProved(kept: KeptSecondStepCode, accountId: string, sessionId: string): Promise<boolean> {
	const service = supabaseServiceClient();
	const usedAt = new Date().toISOString();
	const { data: spent, error: usingError } = await service
		.from('emailed_second_step_codes')
		.update({ used_at: usedAt })
		.eq('id', kept.id)
		.is('used_at', null)
		.select('id');
	if (usingError) throw usingError;
	const spentCodes = spent ?? [];
	if (spentCodes.length === 0) return false;
	const { error } = await service
		.from('emailed_second_step_passes')
		.upsert({ session_id: sessionId, account_id: accountId }, { onConflict: 'session_id', ignoreDuplicates: true });
	if (error) throw error;
	return true;
}

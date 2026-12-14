import { hasEmailedSecondStep } from './emailedSecondStepReads';
import { secondStepMethods, type SecondStepMethod } from '$lib/data/secondStep/secondStepRules';
import type { SupabaseClient } from '@supabase/supabase-js';

const verified = 'verified';

/** The second step one account has, read as the service for a caller who is not signed in on the site. */
export async function secondStepMethodOf(service: SupabaseClient, accountId: string): Promise<SecondStepMethod | null> {
	const { admin } = service.auth;
	const { data } = await admin.mfa.listFactors({ userId: accountId });
	const factors = data?.factors ?? [];
	if (factors.some(({ status }) => status === verified)) return secondStepMethods.authenticatorApp;
	const isEmailed = await hasEmailedSecondStep(service, accountId);
	return isEmailed ? secondStepMethods.emailedCode : null;
}

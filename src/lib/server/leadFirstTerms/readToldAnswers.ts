import { answersAsTold } from '$lib/data/preOnboarding/answersAsTold';
import { getPreOnboardingForClient } from '$lib/server/preOnboarding/getPreOnboardingForClient';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

/**
 * What a lead told us on its pre-onboarding answers page, latest answers first, one line per question answered.
 * Read as the service, since the account lead's Claude asking may not see the invitations.
 */
export async function readToldAnswers(clientId: string): Promise<string[]> {
	const invitations = await getPreOnboardingForClient(supabaseServiceClient(), clientId);
	const answered = invitations.find((invitation) => invitation.answeredAt !== null);
	if (answered === undefined) return [];
	return answersAsTold(answered.answers);
}

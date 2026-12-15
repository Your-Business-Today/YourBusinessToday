import { getPreOnboardingForClient } from '$lib/server/preOnboarding/getPreOnboardingForClient';
import { savingsScreenOf, type SavingsScreen } from '$lib/data/savings/savingsScreen';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';

/**
 * The savings worked out from the answers the business typed before its meeting, the same figures the meeting's
 * savings screen shows; null until they have answered. The answers are kept by Your Business Today, so this reads
 * with the service key: only call it once the caller has been let in to this client.
 */
export async function readSavingsOfClient(clientId: string): Promise<SavingsScreen | null> {
	const invitations = await getPreOnboardingForClient(supabaseServiceClient(), clientId);
	const answered = invitations.find((invitation) => invitation.answeredAt !== null);
	if (answered === undefined) return null;
	return savingsScreenOf(answered.answers);
}

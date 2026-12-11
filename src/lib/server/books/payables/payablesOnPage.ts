import type { Payable } from '$lib/data/books/payables/payable';
import { requireUser } from '$lib/server/auth/requireUser';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { canApproveAt } from '$lib/server/books/approvals/approverSeat';
import { readPayables } from './payables';

/** The books' own pages have let the person in already, so the service client may read who holds the approving role. */
const afterAccessCheck = () => supabaseServiceClient();

/** The organisation's unpaid bills, and whether the person looking is the one named to approve bills. */
export async function readPayablesOnPage(locals: App.Locals, organisationId: string): Promise<{ payables: Payable[]; canApprove: boolean }> {
	const user = await requireUser(locals);
	const [payables, canApprove] = await Promise.all([
		readPayables(afterAccessCheck(), organisationId),
		canApproveAt(afterAccessCheck(), organisationId, user.id, 'bill')
	]);
	return { payables, canApprove };
}

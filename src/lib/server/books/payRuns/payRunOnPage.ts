import { error } from '@sveltejs/kit';
import { payRunApprover } from '$lib/data/books/approvers/recordApprovers';
import type { PayRunInFull } from '$lib/data/books/payRuns/payRun';
import { requireUser } from '$lib/server/auth/requireUser';
import { holdsApproverRole } from '$lib/server/books/approvals/holdsApproverRole';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { readPayRunInFull } from './payRunInFull';

const httpNotFound = 404;

/** The books' own pages have let the person in already, so the service client may read who sits as a director. */
const afterAccessCheck = () => supabaseServiceClient();

/** One run with its bills, and whether the person looking is a sitting director who may approve it. */
export async function readPayRunOnPage(locals: App.Locals, organisationId: string, payRunId: string): Promise<PayRunInFull & { canApprove: boolean }> {
	const user = await requireUser(locals);
	const holder = { organisationId, accountId: user.id };
	const [inFull, canApprove] = await Promise.all([
		readPayRunInFull(afterAccessCheck(), organisationId, payRunId),
		holdsApproverRole(afterAccessCheck(), holder, payRunApprover)
	]);
	if (inFull === null) error(httpNotFound, 'No such pay run is in these books.');
	return { ...inFull, canApprove };
}

import { fail } from '@sveltejs/kit';
import { forgetPersonNetwork } from '$lib/server/network/forgetPersonNetwork';
import { neverApproachReasonRefusal, parseNeverApproachReason } from '$lib/data/neverApproachRules';
import { requireStaff } from '$lib/server/auth/requireStaff';
import type { RequestEvent } from '@sveltejs/kit';

/** The person page's delete of everything the prospect network holds about them. */
export async function forgetNetwork({ locals, params, request }: RequestEvent<{ personId: string }>) {
	await requireStaff(locals);
	const reason = parseNeverApproachReason((await request.formData()).get('reason'));
	if (reason === null) return fail(400, { message: neverApproachReasonRefusal });
	await forgetPersonNetwork(locals.supabase, params.personId, reason);
	return { message: null };
}

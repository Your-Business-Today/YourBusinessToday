import { fail, type RequestEvent } from '@sveltejs/kit';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { staffKeeperFor } from '../staffKeeperFor';
import { decideLeave } from './decideLeave';
import { withdrawLeave } from './withdrawLeave';
import { cancelLeave } from './cancelLeave';
import type { LeaveKeeping } from './leaveKeeping';
import type { StaffKeeper } from '../staffRegisterView';
import type { SupabaseClient } from '@supabase/supabase-js';

const badRequest = 400;

type OrganisationEvent = RequestEvent<{ organisationId: string }>;
type LeaveCommand = (supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>) => Promise<LeaveKeeping>;

/** What a page's holiday form is told: the refusal, kept apart from the record's own, or what was done. */
export function leaveFormAnswer(keeping: LeaveKeeping) {
	if (!keeping.isKept) return fail(badRequest, { leaveRefusal: keeping.refusal });
	return { message: keeping.message };
}

function formActionOf(command: LeaveCommand) {
	return async ({ locals, params, request }: OrganisationEvent) => {
		const keeper = await staffKeeperFor(locals, params.organisationId);
		const input = Object.fromEntries(await request.formData());
		return leaveFormAnswer(await command(supabaseServiceClient(), keeper, input));
	};
}

/** The presses on a request, the same on the register and on a person's record: decide, withdraw, cancel. */
export const leaveRequestFormActions = {
	decideLeave: formActionOf(decideLeave),
	withdrawLeave: formActionOf(withdrawLeave),
	cancelLeave: formActionOf(cancelLeave)
};

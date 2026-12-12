import type { RequestEvent } from '@sveltejs/kit';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { staffKeeperFor } from '../staffKeeperFor';
import { requestLeave } from './requestLeave';
import { setLeaveAllowance } from './setLeaveAllowance';
import { leaveFormAnswer, leaveRequestFormActions } from './leaveFormActions';
import type { LeaveKeeping } from './leaveKeeping';
import type { StaffKeeper } from '../staffRegisterView';
import type { SupabaseClient } from '@supabase/supabase-js';

type PersonEvent = RequestEvent<{ organisationId: string; staffMemberId: string }>;
type PersonLeaveCommand = (
	supabase: SupabaseClient,
	keeper: StaffKeeper,
	staffMemberId: string,
	input: Record<string, unknown>
) => Promise<LeaveKeeping>;

function personFormActionOf(command: PersonLeaveCommand) {
	return async ({ locals, params, request }: PersonEvent) => {
		const keeper = await staffKeeperFor(locals, params.organisationId);
		const input = Object.fromEntries(await request.formData());
		return leaveFormAnswer(await command(supabaseServiceClient(), keeper, params.staffMemberId, input));
	};
}

/** The holiday presses on a person's record: ask for days, set their allowance, and the presses on each request. */
export const personLeaveFormActions = {
	requestLeave: personFormActionOf(requestLeave),
	setAllowance: personFormActionOf(setLeaveAllowance),
	...leaveRequestFormActions
};

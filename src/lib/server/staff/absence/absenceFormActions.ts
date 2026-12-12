import type { RequestEvent } from '@sveltejs/kit';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { staffKeeperFor } from '../staffKeeperFor';
import { leaveFormAnswer } from '../leave/leaveFormActions';
import { recordAbsence } from './recordAbsence';
import { removeAbsence } from './removeAbsence';

type PersonEvent = RequestEvent<{ organisationId: string; staffMemberId: string }>;

/** The absence presses on a person's record: record a spell, and take one off the record with the reason. */
export const absenceFormActions = {
	recordAbsence: async ({ locals, params, request }: PersonEvent) => {
		const keeper = await staffKeeperFor(locals, params.organisationId);
		const input = Object.fromEntries(await request.formData());
		return leaveFormAnswer(await recordAbsence(supabaseServiceClient(), keeper, params.staffMemberId, input));
	},
	removeAbsence: async ({ locals, params, request }: PersonEvent) => {
		const keeper = await staffKeeperFor(locals, params.organisationId);
		const input = Object.fromEntries(await request.formData());
		return leaveFormAnswer(await removeAbsence(supabaseServiceClient(), keeper, input));
	}
};

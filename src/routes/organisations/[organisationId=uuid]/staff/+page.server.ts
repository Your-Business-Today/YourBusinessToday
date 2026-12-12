import { fail, redirect } from '@sveltejs/kit';
import { ukToday } from '$lib/data/ukClock';
import { openStaffRegister } from '$lib/server/staff/staffRegisterView';
import { unlinkedLogins } from '$lib/server/staff/unlinkedLogins';
import { staffFormInput } from '$lib/server/staff/staffFormInput';
import { addStaffMember } from '$lib/server/staff/addStaffMember';
import { staffKeeperFor } from '$lib/server/staff/staffKeeperFor';
import { readLeaveSettings } from '$lib/server/staff/leave/readLeave';
import { readLeaveWaiting } from '$lib/server/staff/leave/readLeaveWaiting';
import { readAbsenceSummaries } from '$lib/server/staff/absence/readAbsenceSummaries';
import { saveLeaveSettings } from '$lib/server/staff/leave/saveLeaveSettings';
import { leaveFormAnswer, leaveRequestFormActions } from '$lib/server/staff/leave/leaveFormActions';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const seeOther = 303;
const badRequest = 400;

export const load: PageServerLoad = async ({ locals, params }) => {
	const keeper = await staffKeeperFor(locals, params.organisationId);
	const supabase = supabaseServiceClient();
	const view = await openStaffRegister(supabase, keeper);
	const isDirector = view.isDirector;
	const logins = isDirector ? await unlinkedLogins(supabase, keeper.organisationId, view.register) : [];
	const today = ukToday();
	const [waiting, settings, absence] = await Promise.all([
		readLeaveWaiting(supabase, keeper),
		readLeaveSettings(supabase, keeper.organisationId),
		readAbsenceSummaries(supabase, keeper, today)
	]);
	return { people: view.readable, isDirector, logins, waiting, settings, absence, today };
};

export const actions = {
	addPerson: async ({ locals, params, request }) => {
		const keeper = await staffKeeperFor(locals, params.organisationId);
		const keeping = await addStaffMember(supabaseServiceClient(), keeper, staffFormInput(await request.formData()));
		if (!keeping.isKept) return fail(badRequest, { refusal: keeping.refusal });
		redirect(seeOther, `/organisations/${keeper.organisationId}/staff/${keeping.staffMemberId}`);
	},
	saveLeaveSettings: async ({ locals, params, request }) => {
		const keeper = await staffKeeperFor(locals, params.organisationId);
		const input = Object.fromEntries(await request.formData());
		return leaveFormAnswer(await saveLeaveSettings(supabaseServiceClient(), keeper, input));
	},
	...leaveRequestFormActions
} satisfies Actions;

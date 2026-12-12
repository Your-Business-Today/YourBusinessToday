import { error, fail, redirect } from '@sveltejs/kit';
import { staffKeeperFor } from '$lib/server/staff/staffKeeperFor';
import { openPayRegister } from '$lib/server/staff/pay/payReach';
import { readPayPeriods } from '$lib/server/staff/pay/readPayPeriods';
import { openPayPeriod } from '$lib/server/staff/pay/openPayPeriod';
import { payRefusals } from '$lib/data/staff/pay/payRefusals';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const forbidden = 403;
const badRequest = 400;
const seeOther = 303;

export const load: PageServerLoad = async ({ locals, params }) => {
	const supabase = supabaseServiceClient();
	const keeper = await staffKeeperFor(locals, params.organisationId);
	const view = await openPayRegister(supabase, keeper);
	if (view === null) error(forbidden, payRefusals.notADirector);
	return { periods: await readPayPeriods(supabase, keeper.organisationId) };
};

export const actions = {
	openPeriod: async ({ locals, params, request }) => {
		const keeper = await staffKeeperFor(locals, params.organisationId);
		const opening = await openPayPeriod(supabaseServiceClient(), keeper, Object.fromEntries(await request.formData()));
		if ('refusal' in opening) return fail(badRequest, { refusal: opening.refusal });
		redirect(seeOther, `/organisations/${keeper.organisationId}/staff/pay/${opening.payPeriodId}`);
	}
} satisfies Actions;

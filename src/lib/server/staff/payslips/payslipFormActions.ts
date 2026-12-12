import { fail, type RequestEvent } from '@sveltejs/kit';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import { staffKeeperFor } from '../staffKeeperFor';
import { grantPayslipFile } from './grantPayslipFile';
import { recordPayslipFile } from './recordPayslipFile';

type PayslipEvent = RequestEvent<{ organisationId: string; staffMemberId: string; payPeriodId: string }>;

const badRequest = 400;

async function payslipInput({ request, params }: PayslipEvent): Promise<Record<string, unknown>> {
	const input = Object.fromEntries(await request.formData());
	return { ...input, staffMemberId: params.staffMemberId, payPeriodId: params.payPeriodId };
}

function keeperOf({ locals, params }: PayslipEvent) {
	return staffKeeperFor(locals, params.organisationId);
}

/** The presses on a payslip's page: keep the payslip PDF from the payroll software, as a director. */
export const payslipFormActions = {
	grantPayslip: async (event: PayslipEvent) => {
		const keeper = await keeperOf(event);
		const grant = await grantPayslipFile(supabaseServiceClient(), keeper, await payslipInput(event));
		if ('refusal' in grant) return fail(badRequest, { message: grant.refusal });
		return grant;
	},
	recordPayslip: async (event: PayslipEvent) => {
		const keeper = await keeperOf(event);
		const refusal = await recordPayslipFile(supabaseServiceClient(), keeper, await payslipInput(event));
		if (refusal !== null) return fail(badRequest, { message: refusal });
		return { message: 'The payslip file is kept.' };
	}
};

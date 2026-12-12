import { error } from '@sveltejs/kit';
import { staffKeeperFor } from '$lib/server/staff/staffKeeperFor';
import { findPayslip } from '$lib/server/staff/payslips/readPersonPayslips';
import { payslipFormActions } from '$lib/server/staff/payslips/payslipFormActions';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { Actions, PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ locals, params }) => {
	const keeper = await staffKeeperFor(locals, params.organisationId);
	const { staffMemberId, payPeriodId } = params;
	const found = await findPayslip(supabaseServiceClient(), keeper, { staffMemberId, payPeriodId });
	if (typeof found === 'string') error(notFound, found);
	const { member, payslip, isDirector } = found;
	return { member, payslip, canKeepFiles: isDirector };
};

export const actions = payslipFormActions satisfies Actions;

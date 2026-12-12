import { error, redirect } from '@sveltejs/kit';
import { staffKeeperFor } from '$lib/server/staff/staffKeeperFor';
import { payslipFileLink } from '$lib/server/staff/payslips/payslipFileLink';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const notFound = 404;
const seeOther = 303;

export const GET: RequestHandler = async ({ locals, params }) => {
	const keeper = await staffKeeperFor(locals, params.organisationId);
	const { staffMemberId, payPeriodId } = params;
	const fetched = await payslipFileLink(supabaseServiceClient(), keeper, { staffMemberId, payPeriodId });
	if ('refusal' in fetched) error(notFound, fetched.refusal);
	redirect(seeOther, fetched.link);
};

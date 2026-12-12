import { error, redirect } from '@sveltejs/kit';
import { staffKeeperFor } from '$lib/server/staff/staffKeeperFor';
import { payReportLink } from '$lib/server/staff/pay/payReportLink';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { RequestHandler } from './$types';

const notFound = 404;
const seeOther = 303;

export const GET: RequestHandler = async ({ locals, params }) => {
	const keeper = await staffKeeperFor(locals, params.organisationId);
	const fetched = await payReportLink(supabaseServiceClient(), keeper, { payPeriodId: params.payPeriodId, reportId: params.reportId });
	if ('refusal' in fetched) error(notFound, fetched.refusal);
	redirect(seeOther, fetched.link);
};

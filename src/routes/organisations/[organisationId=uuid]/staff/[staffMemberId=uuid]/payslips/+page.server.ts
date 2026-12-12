import { error } from '@sveltejs/kit';
import { staffKeeperFor } from '$lib/server/staff/staffKeeperFor';
import { readPersonPayslips } from '$lib/server/staff/payslips/readPersonPayslips';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { PageServerLoad } from './$types';

const notFound = 404;

export const load: PageServerLoad = async ({ locals, params }) => {
	const keeper = await staffKeeperFor(locals, params.organisationId);
	const person = await readPersonPayslips(supabaseServiceClient(), keeper, params.staffMemberId);
	if (typeof person === 'string') error(notFound, person);
	return { person };
};

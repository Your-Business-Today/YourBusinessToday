import { error } from '@sveltejs/kit';
import { staffKeeperFor } from '$lib/server/staff/staffKeeperFor';
import { openPayRegister } from '$lib/server/staff/pay/payReach';
import { readPayPeriod } from '$lib/server/staff/pay/readPayPeriod';
import { payPeriodFormActions } from '$lib/server/staff/pay/payPeriodFormActions';
import { readPayPostings } from '$lib/server/staff/payBooks/postedPay';
import { payRefusals } from '$lib/data/staff/pay/payRefusals';
import { supabaseServiceClient } from '$lib/server/payments/supabaseServiceClient';
import type { StaffMember } from '$lib/data/staff/staffDetails';
import type { PayPeriod } from '$lib/data/staff/pay/payPeriod';
import type { Actions, PageServerLoad } from './$types';

const forbidden = 403;
const notFound = 404;

function isEmployedIn(member: StaffMember, period: PayPeriod): boolean {
	const { startDate, leavingDate } = member;
	if (startDate > period.lastDay) return false;
	return leavingDate === null || leavingDate >= period.firstDay;
}

export const load: PageServerLoad = async ({ locals, params }) => {
	const supabase = supabaseServiceClient();
	const keeper = await staffKeeperFor(locals, params.organisationId);
	const view = await openPayRegister(supabase, keeper);
	if (view === null) error(forbidden, payRefusals.notADirector);
	const period = await readPayPeriod(supabase, keeper.organisationId, params.payPeriodId);
	if (period === null) error(notFound, payRefusals.noSuchPeriod);
	const people = view.register.filter((member) => isEmployedIn(member, period));
	const postings = await readPayPostings(supabase, period.id);
	return { period, people, register: view.register, postings };
};

export const actions = payPeriodFormActions satisfies Actions;

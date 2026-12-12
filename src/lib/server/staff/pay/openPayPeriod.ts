import type { SupabaseClient } from '@supabase/supabase-js';
import { validatePayPeriod } from '$lib/data/staff/pay/validatePayFiling';
import { payRefusals } from '$lib/data/staff/pay/payRefusals';
import type { StaffKeeper } from '../staffRegisterView';
import { openPayRegister } from './payReach';
import { payTables } from './payStorage';

const uniqueViolation = '23505';

/** What opening a period came to: its id, or why not. */
export type PayPeriodOpening = { payPeriodId: string } | { refusal: string };

/** A director opens a pay period, ready for its figures. */
export async function openPayPeriod(supabase: SupabaseClient, keeper: StaffKeeper, input: Record<string, unknown>): Promise<PayPeriodOpening> {
	const view = await openPayRegister(supabase, keeper);
	if (view === null) return { refusal: payRefusals.notADirector };
	const given = validatePayPeriod(input);
	if (typeof given === 'string') return { refusal: given };
	const { data, error } = await supabase
		.from(payTables.periods)
		.insert({
			organisation_id: keeper.organisationId,
			first_day: given.firstDay,
			last_day: given.lastDay,
			pay_day: given.payDay,
			opened_by: keeper.accountId
		})
		.select('id')
		.single();
	if (error?.code === uniqueViolation) return { refusal: payRefusals.periodTaken };
	if (error) throw error;
	return { payPeriodId: String(data.id) };
}

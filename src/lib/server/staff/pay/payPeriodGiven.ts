import type { SupabaseClient } from '@supabase/supabase-js';
import { isUuid } from '$lib/data/isUuid';
import { payRefusals } from '$lib/data/staff/pay/payRefusals';
import type { PayPeriodRecord } from '$lib/data/staff/pay/payPeriod';
import { readPayPeriod } from './readPayPeriod';

/** The period an input names by payPeriodId, when it is the organisation's; otherwise why not. */
export async function payPeriodGiven(
	supabase: SupabaseClient,
	organisationId: string,
	input: Record<string, unknown>
): Promise<PayPeriodRecord | string> {
	const { payPeriodId } = input;
	if (typeof payPeriodId !== 'string' || !isUuid(payPeriodId)) return payRefusals.payPeriodId;
	const period = await readPayPeriod(supabase, organisationId, payPeriodId);
	return period ?? payRefusals.noSuchPeriod;
}

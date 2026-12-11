import type { SupabaseClient } from '@supabase/supabase-js';
import { ukClockAt } from '$lib/data/ukClock';
import type { MoneyInChoices } from '$lib/data/books/presses/moneyInChoices';
import { findBillingChoices } from '../organisationBilling/billingChoices';
import { findCustomers } from '../customers';

/** What a draft invoice or a billing schedule may be made of: the customers in use, as the Billing tab's lines offer the rest. */
export async function readMoneyInChoices(supabase: SupabaseClient, organisation: { id: string; name: string }): Promise<MoneyInChoices> {
	const [customers, lineChoices] = await Promise.all([findCustomers(supabase, organisation.id), findBillingChoices(supabase, organisation)]);
	const inUse = customers.filter((customer) => !customer.isArchived);
	const today = ukClockAt(new Date()).date;
	return { ...lineChoices, customers: inUse.map(({ id, name }) => ({ id, label: name })), today };
}

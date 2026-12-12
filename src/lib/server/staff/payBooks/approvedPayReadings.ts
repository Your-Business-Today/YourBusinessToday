import type { SupabaseClient } from '@supabase/supabase-js';
import { findTaxRegistrations } from '$lib/server/companyDeadlines/keptTaxRegistrations';
import { weekEntriesOfStaffPay } from '$lib/data/staff/payBooks/payCashflow';
import { payeOwedByDueDay } from '$lib/data/staff/payBooks/payeOwed';
import type { WeekEntry, WeeksSpan } from '$lib/data/books/cashflow/weeks/weekEntry';
import type { TaxRegistrations } from '$lib/data/companyDeadlines/taxRegistrations';
import { readApprovedPay } from './readApprovedPay';

/** What approved staff pay pays within the weeks: net pay, HMRC and the pension, each on its day. */
export async function readStaffPayWeekEntries(supabase: SupabaseClient, organisationId: string, span: WeeksSpan): Promise<WeekEntry[]> {
	const [pays, registrations] = await Promise.all([readApprovedPay(supabase, organisationId), findTaxRegistrations(supabase, organisationId)]);
	return weekEntriesOfStaffPay(pays, registrations.payePayments, span);
}

/** What approved staff pay owes HMRC, by the day it is due. */
export async function readPayeOwed(supabase: SupabaseClient, organisationId: string, registrations: TaxRegistrations): Promise<Map<string, number>> {
	return payeOwedByDueDay(await readApprovedPay(supabase, organisationId), registrations.payePayments);
}

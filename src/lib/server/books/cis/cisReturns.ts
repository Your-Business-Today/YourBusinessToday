import type { SupabaseClient } from '@supabase/supabase-js';
import { cisReturnOf, type CisReturn, type CisSubcontractor } from '$lib/data/books/cis/cisReturn';
import { cisReturnRefusals } from '$lib/data/books/cis/cisReturnRules';
import { describeTaxMonth, taxMonthDaysOf, taxMonthRefusal, type TaxMonth } from '$lib/data/books/cis/taxMonths';
import { ukToday } from '$lib/data/ukClock';
import { getDisplayNameOf } from '$lib/server/auth/getDisplayNameOf';
import { findSuppliers } from '$lib/server/books/suppliers/suppliers';
import { refuseWhen } from '$lib/server/books/booksRefusal';
import { findCisContractor } from './cisContractors';
import { findCisPayments, findCisPaymentsInTaxMonth } from './cisPayments';
import { cisReturnMonthsOf, type CisReturnMonth } from '$lib/data/books/cis/cisReturnMonths';
import { findCisRegistrations } from './cisRegistrations';
import { findFiledCisReturns, keepFiledCisReturn } from './filedCisReturns';

async function findCisSubcontractors(supabase: SupabaseClient, organisationId: string): Promise<CisSubcontractor[]> {
	const [suppliers, registrations] = await Promise.all([findSuppliers(supabase, organisationId), findCisRegistrations(supabase, organisationId)]);
	return suppliers.map((supplier) => ({ supplierId: supplier.id, name: supplier.name, registration: registrations.get(supplier.id) ?? null }));
}

/** A tax month's CIS300, worked from the payments made in it with CIS taken, with whether it is marked filed. */
export async function readCisReturn(supabase: SupabaseClient, organisationId: string, taxMonthGiven: unknown): Promise<CisReturn> {
	refuseWhen(taxMonthRefusal('taxMonth', taxMonthGiven));
	const taxMonth = taxMonthGiven as TaxMonth;
	const [contractor, payments, subcontractors, filedReturns] = await Promise.all([
		findCisContractor(supabase, organisationId),
		findCisPaymentsInTaxMonth(supabase, organisationId, taxMonth),
		findCisSubcontractors(supabase, organisationId),
		findFiledCisReturns(supabase, organisationId)
	]);
	return cisReturnOf(taxMonth, { contractor, payments, subcontractors, filed: filedReturns.get(taxMonth) ?? null });
}

/** Whose return is marked filed: the organisation's books, the tax month and who marks it. */
export type CisFilingMarked = { organisationId: string; taxMonth: unknown; accountId: string };

/**
 * Marks a tax month's return filed with HMRC, once the month is over: its totals are kept as they stood, and the month
 * is locked so no bill with CIS taken is paid into it afterwards. A month marked filed before is refused.
 */
export async function markCisReturnFiled(supabase: SupabaseClient, marked: CisFilingMarked): Promise<CisReturn> {
	const { organisationId, accountId } = marked;
	const cisReturn = await readCisReturn(supabase, organisationId, marked.taxMonth);
	const monthWords = describeTaxMonth(cisReturn.taxMonth);
	refuseWhen(cisReturn.filed === null ? null : cisReturnRefusals.filedAlready(monthWords));
	const isOver = taxMonthDaysOf(cisReturn.taxMonth).endsOn < ukToday();
	refuseWhen(isOver ? null : cisReturnRefusals.monthNotOver(monthWords));
	const { gross, materials, deduction } = cisReturn.totals;
	const markedFiledByName = await getDisplayNameOf(supabase, accountId);
	const filed = { subcontractorCount: cisReturn.lines.length, gross, materials, deduction, markedFiledByName, markedFiledAt: new Date().toISOString() };
	await keepFiledCisReturn(supabase, organisationId, cisReturn.taxMonth, { ...filed, markedFiledBy: accountId });
	return { ...cisReturn, filed };
}

/** Why a bill with CIS taken cannot be paid on the day, or null when its tax month is not marked filed. */
export async function filedMonthRefusal(supabase: SupabaseClient, organisationId: string, taxMonth: TaxMonth): Promise<string | null> {
	const filedReturns = await findFiledCisReturns(supabase, organisationId);
	return filedReturns.has(taxMonth) ? cisReturnRefusals.paidIntoFiledMonth(describeTaxMonth(taxMonth)) : null;
}

/** The last twelve tax months to today's, each with its return's totals and whether it is marked filed. */
export async function readCisReturnMonths(supabase: SupabaseClient, organisationId: string): Promise<CisReturnMonth[]> {
	const [payments, filed] = await Promise.all([findCisPayments(supabase, organisationId), findFiledCisReturns(supabase, organisationId)]);
	return cisReturnMonthsOf(ukToday(), payments, filed);
}

import type { SupabaseClient } from '@supabase/supabase-js';
import { azureAgainstFee, monthlyFeeOf, type BilledAzureCost } from '$lib/data/books/azure/azureCostAgainstFee';
import type { BilledSchedule } from '$lib/data/books/organisationBilling';
import { fromPence, toPence } from '$lib/data/books/money';
import { monthOfDay } from '$lib/data/books/monthKey';
import { findAzureCostShares } from '../azureCostShare';
import { costShareUsageTable } from '../costShareUsageReadings';
import type { BillerBooks } from '../billerBooks';

type UsageRow = { month: string; usage: number | string };

/**
 * The client's latest month of Azure cost, read from the usage kept against the cost centres its schedule lines are kept
 * in, beside what its schedules charge a month; null when the biller's books split no Azure bill. Staff only.
 */
export async function readBilledAzureCost(service: SupabaseClient, books: BillerBooks, schedules: BilledSchedule[], today: string): Promise<BilledAzureCost | null> {
	const [share] = await findAzureCostShares(service, books.id);
	if (share === undefined) return null;
	const costCentreIds = [...new Set(schedules.flatMap((schedule) => schedule.lines.flatMap((line) => (line.costCentreId === null ? [] : [line.costCentreId]))))];
	const monthlyFee = monthlyFeeOf(schedules);
	const latest = costCentreIds.length === 0 ? null : await latestMonthOfUsage(service, share.costShareId, costCentreIds);
	const cost = latest?.cost ?? 0;
	const month = latest?.month ?? null;
	const isMonthSoFar = month !== null && month === monthOfDay(today);
	return { month, isMonthSoFar, cost, monthlyFee, ...azureAgainstFee(cost, monthlyFee), hasCostCentre: costCentreIds.length > 0 };
}

async function latestMonthOfUsage(service: SupabaseClient, costShareId: string, costCentreIds: string[]): Promise<{ month: string; cost: number } | null> {
	const { data, error } = await service.from(costShareUsageTable).select('month, usage').eq('cost_share_id', costShareId).in('cost_centre_id', costCentreIds);
	if (error !== null) throw error;
	const rows = data as UsageRow[];
	const month = rows.map((row) => monthOfDay(row.month)).sort().at(-1);
	if (month === undefined) return null;
	const pence = rows.filter((row) => monthOfDay(row.month) === month).reduce((total, row) => total + toPence(Number(row.usage)), 0);
	return { month, cost: fromPence(pence) };
}

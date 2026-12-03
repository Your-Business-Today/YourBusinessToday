import type { SupabaseClient } from '@supabase/supabase-js';
import { monthOfDay, shiftMonth, type MonthKey } from '$lib/data/books/monthKey';
import { ukClockAt } from '$lib/data/ukClock';
import { readAzureCostAccess, azureAccessNotSetUp } from '$lib/server/azureCosts/azureCostAccess';
import { findAzureCostShares, type AzureCostShare } from '$lib/server/books/azureCostShare';
import { messageOf } from '$lib/server/books/booksStep';
import { recordAzureClientCosts } from '$lib/server/books/recordAzureClientCosts';
import type { WatchOutcome } from './watchRunLog';
import type { WatchSource } from './watchSource';

export const azureClientCostsSourceName = 'azure_client_costs';

const lastMonth = -1;

/** Knocked by Vercel's cron each morning: reads last month and this month so far from Azure and keeps each client's share of the bill. */
export const azureClientCostsSource: WatchSource = {
	name: azureClientCostsSourceName,
	summary: "reads each client's Azure cost for last month and this month so far, and keeps it as their share of the Azure bill in the books",
	run: runAzureClientCosts
};

async function runAzureClientCosts(supabase: SupabaseClient): Promise<WatchOutcome> {
	if (readAzureCostAccess() === null) return outcomeOf(0, azureAccessNotSetUp);
	const shares = await findAzureCostShares(supabase);
	if (shares.length === 0) return outcomeOf(0, 'No organisation keeps an Azure bill to split; set_azure_cost_centre names the cost centre that does.');
	const thisMonth = monthOfDay(ukClockAt(new Date()).date);
	const months = [shiftMonth(thisMonth, lastMonth), thisMonth];
	const runs = shares.flatMap((share) => months.map((month) => ({ share, month })));
	const results: { text: string; isKept: boolean }[] = [];
	for (const run of runs) results.push(await recordMonth(supabase, run.share, run.month));
	const monthsKept = results.filter((result) => result.isKept).length;
	const notes = results.map((result) => result.text);
	return outcomeOf(monthsKept, notes.join(' '));
}

/** One month of one organisation's bill; a refusal, such as a month the books have closed, is named and the run goes on. */
async function recordMonth(supabase: SupabaseClient, share: AzureCostShare, month: MonthKey): Promise<{ text: string; isKept: boolean }> {
	try {
		const recorded = await recordAzureClientCosts(supabase, share, month);
		const lineCount = recorded.costs.lines.length;
		return { text: `${share.organisationId} ${month}: ${lineCount} client line(s) kept. ${recorded.notes.join(' ')}`.trim(), isKept: true };
	} catch (failure) {
		return { text: `${share.organisationId} ${month}: not kept, ${messageOf(failure)}.`, isKept: false };
	}
}

function outcomeOf(rowsWritten: number, note: string): WatchOutcome {
	return { rowsWritten, resumeMarker: new Date().toISOString(), note, isFinished: true };
}

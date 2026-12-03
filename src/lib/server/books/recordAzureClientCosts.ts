import type { SupabaseClient } from '@supabase/supabase-js';
import type { AzureClientCostLine, AzureClientCosts } from '$lib/data/books/azure/azureClientCosts';
import { fromPence, toPence } from '$lib/data/books/money';
import type { MonthKey } from '$lib/data/books/monthKey';
import { isSharingIn, type CostShareMember } from '$lib/data/books/sharing/costShare';
import { azureAccessNotSetUp } from '$lib/server/azureCosts/azureCostAccess';
import { BooksRefusal } from './booksRefusal';
import type { AzureCostShare } from './azureCostShare';
import { costCentresOfLines } from './azureCostCentres';
import { addCostCentreMember } from './costShareCostCentreMembers';
import { CostShareTables, costShareMemberColumns, fromCostShareMemberRow, type CostShareMemberRow } from './costShares';
import { recordCostShareUsage } from './costShareUsageWrites';
import { readAzureClientCosts } from './readAzureClientCosts';

/** The month as recorded: the costs by client, each with its cost centre, and anything the split could not take as given. */
export type RecordedAzureCosts = { costs: AzureClientCosts; notes: string[] };

/** Reads the month from Azure and keeps each client's cost as its usage of the Azure shared cost, so the books split the bill by it. */
export async function recordAzureClientCosts(supabase: SupabaseClient, share: AzureCostShare, month: MonthKey): Promise<RecordedAzureCosts> {
	const { organisationId } = share;
	const read = await readAzureClientCosts(supabase, organisationId, month);
	if (read === null) throw new BooksRefusal(azureAccessNotSetUp);
	const lines = await costCentresOfLines(supabase, organisationId, read.lines);
	const notes = await bringMembersIn(supabase, share, month, lines);
	const usage = usageByCostCentre(lines, notes);
	const readings = [...usage.entries()].map(([costCentreId, pence]) => ({ costCentreId, usage: fromPence(pence) }));
	await recordCostShareUsage(supabase, organisationId, { costCentreId: share.costCentreId, month, readings });
	return { costs: { ...read, lines }, notes };
}

async function bringMembersIn(supabase: SupabaseClient, share: AzureCostShare, month: MonthKey, lines: AzureClientCostLine[]): Promise<string[]> {
	const { data, error } = await supabase
		.from(CostShareTables.members)
		.select(costShareMemberColumns)
		.eq('organisation_id', share.organisationId)
		.eq('cost_share_id', share.costShareId);
	if (error !== null) throw error;
	const members = (data as CostShareMemberRow[]).map(fromCostShareMemberRow);
	const costCentreIds = [...new Set(lines.map((line) => line.costCentreId as string))];
	const notes: (string | null)[] = [];
	for (const costCentreId of costCentreIds) notes.push(await bringMemberIn(supabase, share, month, members, costCentreId));
	return notes.filter((note): note is string => note !== null);
}

/** Adds the cost centre to the Azure shared cost from the month when it has never shared it; a note when it shares it but not that month. */
async function bringMemberIn(supabase: SupabaseClient, share: AzureCostShare, month: MonthKey, members: CostShareMember[], costCentreId: string): Promise<string | null> {
	const spells = members.filter((member) => member.costCentreId === costCentreId);
	const isSharingThatMonth = spells.some((spell) => isSharingIn(spell, month));
	if (isSharingThatMonth) return null;
	const hasSharedItBefore = spells.length > 0;
	if (hasSharedItBefore) return `Cost centre ${costCentreId} does not share the Azure cost in ${month}, so its reading takes no part that month.`;
	await addCostCentreMember(supabase, share.organisationId, { costCentreId: share.costCentreId, memberCostCentreId: costCentreId, joinedMonth: month });
	return null;
}

function usageByCostCentre(lines: AzureClientCostLine[], notes: string[]): Map<string, number> {
	const usage = new Map<string, number>();
	for (const line of lines) {
		const costCentreId = line.costCentreId as string;
		usage.set(costCentreId, (usage.get(costCentreId) ?? 0) + toPence(line.cost));
	}
	for (const [costCentreId, pence] of usage) {
		if (pence >= 0) continue;
		notes.push(`Cost centre ${costCentreId} came to a credit of ${fromPence(-pence)} in Azure, so it takes no part of the month's bill.`);
		usage.set(costCentreId, 0);
	}
	return usage;
}

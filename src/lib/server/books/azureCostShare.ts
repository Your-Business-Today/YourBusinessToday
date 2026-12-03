import type { SupabaseClient } from '@supabase/supabase-js';
import { CostShareSplitBy } from '$lib/data/books/sharing/costShareUsage';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { BooksRefusal } from './booksRefusal';
import { CostShareTables } from './costShares';
import { setCostShareSplitBy } from './costShareUsageWrites';
import { findCostShare, setCostShare } from './costShareWrites';

/** Where a shared cost's usage readings are read from by the site itself, as books_cost_shares.usage_read_from holds it (0313). */
export const UsageReadFrom = { azure: 'azure' } as const;

/** The shared cost the Azure bill is kept in: its own id and its cost centre's. */
export type AzureCostShare = { organisationId: string; costShareId: string; costCentreId: string };

const oneMonthPerLine = 1;

type AzureShareRow = { organisation_id: string; id: string; cost_centre_id: string };

const fromRow = (row: AzureShareRow): AzureCostShare => ({ organisationId: row.organisation_id, costShareId: row.id, costCentreId: row.cost_centre_id });

/** Every organisation's Azure shared cost, or one organisation's; none until migration 0313 has run. */
export async function findAzureCostShares(supabase: SupabaseClient, organisationId: string | null = null): Promise<AzureCostShare[]> {
	const query = supabase.from(CostShareTables.shares).select('organisation_id, id, cost_centre_id').eq('usage_read_from', UsageReadFrom.azure);
	const { data, error } = organisationId === null ? await query : await query.eq('organisation_id', organisationId);
	if (error !== null && isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	return (data as AzureShareRow[]).map(fromRow);
}

/**
 * Makes the cost centre the Microsoft Azure bill is kept in the organisation's Azure shared cost, split by usage read from
 * Azure: shared a month to a line when it is not shared yet, and in place of any cost centre that was the Azure one before.
 */
export async function setAzureCostCentre(supabase: SupabaseClient, organisationId: string, costCentreId: unknown): Promise<AzureCostShare> {
	const isShared = await isCostCentreShared(supabase, organisationId, costCentreId);
	if (!isShared) await setCostShare(supabase, organisationId, costCentreId, oneMonthPerLine);
	await setCostShareSplitBy(supabase, organisationId, costCentreId, CostShareSplitBy.usage);
	const share = await findCostShare(supabase, organisationId, costCentreId);
	const shares = () => supabase.from(CostShareTables.shares);
	const cleared = await shares().update({ usage_read_from: null }).eq('organisation_id', organisationId).eq('usage_read_from', UsageReadFrom.azure);
	if (cleared.error !== null) throw cleared.error;
	const marked = await shares().update({ usage_read_from: UsageReadFrom.azure }).eq('organisation_id', organisationId).eq('id', share.id);
	if (marked.error !== null) throw marked.error;
	return { organisationId, costShareId: share.id, costCentreId: share.cost_centre_id };
}

async function isCostCentreShared(supabase: SupabaseClient, organisationId: string, costCentreId: unknown): Promise<boolean> {
	try {
		await findCostShare(supabase, organisationId, costCentreId);
		return true;
	} catch (failure) {
		if (failure instanceof BooksRefusal) return false;
		throw failure;
	}
}

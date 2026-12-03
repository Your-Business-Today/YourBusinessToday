import type { SupabaseClient } from '@supabase/supabase-js';
import type { AzureCostSource } from '$lib/data/books/azure/azureClientCosts';
import { AzureCostMatchKinds, azureCostSourceRefusal, azureMatchValueOf, type AzureCostMatchKind } from '$lib/data/books/azure/azureCostSourceRules';
import { validateRecordId } from '$lib/data/isUuid';
import { isSchemaNotYetMigrated } from '$lib/server/schema/schemaNotYetMigrated';
import { BooksRefusal, refuseWhen } from './booksRefusal';
import { findCostCentres } from './costCentres';

export const azureCostSourcesTable = 'books_azure_cost_sources';

const foreignKeyViolation = '23503';

type SourceRow = { match_kind: AzureCostMatchKind; match_value: string; cost_centre_id: string };

/** Where each client's Azure cost is found and the cost centre it is kept in, named; none until migration 0313 has run. */
export async function findAzureCostSources(supabase: SupabaseClient, organisationId: string): Promise<AzureCostSource[]> {
	const { data, error } = await supabase.from(azureCostSourcesTable).select('match_kind, match_value, cost_centre_id').eq('organisation_id', organisationId);
	if (error !== null && isSchemaNotYetMigrated(error)) return [];
	if (error !== null) throw error;
	const costCentres = await findCostCentres(supabase, organisationId);
	const names = new Map(costCentres.map((costCentre) => [costCentre.id, costCentre.name]));
	return (data as SourceRow[]).map((row) => ({
		matchKind: row.match_kind,
		matchValue: row.match_value,
		costCentreId: row.cost_centre_id,
		costCentreName: names.get(row.cost_centre_id) ?? row.match_value
	}));
}

/** Keeps the cost found under a tag value, a resource group or no tag at all in a cost centre, in place of any kept before. */
export async function setAzureCostSource(
	supabase: SupabaseClient,
	organisationId: string,
	request: { matchKind: unknown; matchValue: unknown; costCentreId: unknown }
): Promise<{ matchKind: AzureCostMatchKind; matchValue: string }> {
	refuseWhen(azureCostSourceRefusal(request.matchKind, request.matchValue));
	refuseWhen(validateRecordId('cost centre', String(request.costCentreId ?? '')));
	const matchKind = request.matchKind as AzureCostMatchKind;
	const matchValue = matchKind === AzureCostMatchKinds.untagged ? '' : azureMatchValueOf(request.matchValue as string);
	const row = { organisation_id: organisationId, match_kind: matchKind, match_value: matchValue, cost_centre_id: request.costCentreId, updated_at: new Date().toISOString() };
	const { error } = await supabase.from(azureCostSourcesTable).upsert(row, { onConflict: 'organisation_id,match_kind,match_value' });
	if (error?.code === foreignKeyViolation) throw new BooksRefusal(`No cost centre ${request.costCentreId} is in this organisation's books; list_cost_centres lists them.`);
	if (error !== null) throw error;
	return { matchKind, matchValue };
}

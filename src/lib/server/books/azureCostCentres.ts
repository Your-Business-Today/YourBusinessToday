import type { SupabaseClient } from '@supabase/supabase-js';
import type { AzureClientCostLine } from '$lib/data/books/azure/azureClientCosts';
import { AzureCostMatchKinds } from '$lib/data/books/azure/azureCostSourceRules';
import { addCostCentre, findCostCentres } from './costCentres';
import { setAzureCostSource } from './azureCostSources';

const untaggedCostCentreName = 'Azure, not tagged to a client';

/** Each line's cost centre: the one its source keeps it in, or one made when the tag or the untagged cost is first seen. */
export async function costCentresOfLines(supabase: SupabaseClient, organisationId: string, lines: AzureClientCostLine[]): Promise<AzureClientCostLine[]> {
	const unkept = lines.filter((line) => line.costCentreId === null);
	if (unkept.length === 0) return lines;
	const costCentres = await findCostCentres(supabase, organisationId);
	const byName = new Map(costCentres.map((costCentre) => [costCentre.name.toLowerCase(), costCentre.id]));
	const kept: AzureClientCostLine[] = [];
	for (const line of lines) kept.push(line.costCentreId === null ? await keepLine(supabase, organisationId, line, byName) : line);
	return kept;
}

async function keepLine(supabase: SupabaseClient, organisationId: string, line: AzureClientCostLine, byName: Map<string, string>): Promise<AzureClientCostLine> {
	const name = line.matchKind === AzureCostMatchKinds.untagged ? untaggedCostCentreName : line.matchValue;
	const costCentreId = byName.get(name.toLowerCase()) ?? (await addCostCentre(supabase, organisationId, name)).id;
	byName.set(name.toLowerCase(), costCentreId);
	await setAzureCostSource(supabase, organisationId, { matchKind: line.matchKind, matchValue: line.matchValue, costCentreId });
	return { ...line, costCentreId, label: name };
}
